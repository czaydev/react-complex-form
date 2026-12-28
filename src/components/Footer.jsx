import { useContext } from "react";
import { themeContext } from "../App";

export default function Footer(){
    const {theme, setTheme} = useContext(themeContext);
    return(
        <footer>
            <p>Copyright 2026</p>

            {theme}
        </footer>
    )
}