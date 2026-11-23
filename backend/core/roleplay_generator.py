from sqlalchemy.orm import Session
from core.models import ScenarioLLMResponse, ScenarioNodeLLM
from core.config import settings

from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import PydanticOutputParser

from core.prompts import SCENARIO_PROMPT
from models.scenario import Scenario


class RolePlayGenerator:

    @classmethod
    def _get_llm(cls):
        return ChatOpenAI(model="gpt-4-turbo")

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

        # TODO: process data

        db.commit()
        return scenario_db