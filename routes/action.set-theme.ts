import type {ActionFunction} from "react-router"

import {createThemeAction} from "@qui/react-router-utils"

import {themeCookie} from "../sessions.server"

export const action: ActionFunction = createThemeAction(themeCookie)
