import {useState, useEffect} from 'react'
import {useNavigate} from "react-router-dom"
import axios from "axios"
import ScenarioInput from "./ScenarioInput.jsx"
import LoaderStatus from "./LoadingStatus.jsx"
import {API_BASE_URL} from "../util.js"
