import { useContext } from "react"
import { themeContext } from "../App"

export default function EducationCard({ name, minPrice, offerings }){
    const { setTheme } = useContext(themeContext);
    return(
        <div className="bg-card p-10 rounded-md">
            {name}
            <div>
                <span>{minPrice}₺'den başlayan fiyatlarla...</span>
            </div>
            <div>
                <ul>
                {offerings.map((offering) => (
                    <li key={offering.id}>
                    {offering.modeName} - {offering.price}₺
                    </li>
                ))}
                </ul>


                <button onClick={(prev) => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}>Diğer Renk Temasında gör</button>
            </div>
        </div>
    )
}