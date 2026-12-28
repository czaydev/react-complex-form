import { useContext } from "react"
import { themeContext } from "../App"

export default function Header(){
    const {theme, setTheme} = useContext(themeContext);
    return(
        <header>
            <nav>
                <ul>
                    <li>Anasayfa</li>
                    <li>Hakkımızda</li>
                    <li>Ayarlar</li>
                </ul>
            </nav>

            

            <button onClick={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}>{theme}</button>
        </header>
    )
}