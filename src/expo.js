import "./expo.css";
import { init_engine } from "@utils/motus.js";

const button = Motus.Button({ text: "Log In", action: "logData", children: Motus.Icon("user") })
init_engine([button, `<button data-action="logData">Button${ Motus.Icon("user") }</button>`]);