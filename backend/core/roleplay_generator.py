from sqlalchemy.orm import Session
from core.models import ScenarioLLMResponse, ScenarioNodeLLM


from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import PydanticOutputParser

from core.prompts import SCENARIO_PROMPT
from models.scenario import Scenario, ScenarioNode
from dotenv import load_dotenv

load_dotenv()


class RolePlayGenerator:

    @classmethod
    def _get_llm(cls):
        return ChatOpenAI(model="gpt-4o-mini")


    @classmethod
    def generate_scenario(cls, db: Session, session_id:str, theme: str="salary negotiation")->Scenario:
        llm = cls._get_llm()
        scenario_parser=PydanticOutputParser(pydantic_object=ScenarioLLMResponse)

        prompt=ChatPromptTemplate.from_messages([
            (
                "system",
                SCENARIO_PROMPT
            ),
            (
                "human",
                f"Create a professional roleplay scenario with this theme: {theme}"
            )
        ]).partial(format_instructions=scenario_parser.get_format_instructions())

        raw_response=llm.invoke(prompt.invoke({}))

        response_text = raw_response
        if hasattr(raw_response, "content"):
            response_text = raw_response.content

        scenario_structure = scenario_parser.parse(response_text)

        scenario_db = Scenario(title = scenario_structure.title, session_id=session_id)
        db.add(scenario_db)
        db.flush()

        root_node_data = scenario_structure.rootNode
        if isinstance(root_node_data, dict):
            root_node_data = ScenarioNodeLLM.model_validate(root_node_data)

        cls._process_scenario_node(db, scenario_db.id, root_node_data,is_root=True)

        db.commit()
        return scenario_db


    @classmethod
    def _process_scenario_node(cls, db: Session, scenario_id: int, node_data: ScenarioNodeLLM, is_root: bool= False)->ScenarioNode:
        node= ScenarioNode(
            scenario_id=scenario_id,
            content=node_data.content if hasattr(node_data, "content") else node_data["content"],
            is_root=is_root,
            is_ending=node_data.isEnding if hasattr(node_data, "isEnding") else node_data["isEnding"],
            is_successful_outcome=node_data.isSuccessfulOutcome if hasattr(node_data, "isSuccessfulOutcome") else node_data["isSuccessfulOutcome"],
            options = []
        )

        db.add(node)
        db.flush()

        if not node.is_ending and (hasattr(node_data, "options") and node_data.options):
            options_list=[]
            for option_data in node_data.options:
                next_node = option_data.nextNode

                if isinstance(next_node, dict):
                    next_node = ScenarioNodeLLM.model_validate(next_node)
                    
                    child_node=cls._process_scenario_node(db, scenario_id, next_node, False)
                    options_list.append({
                        "text": option_data.text,
                        "node_id":child_node.id
                    })

            node.options=options_list

        db.flush()
        return node


