export default function education({mode, inputs}) {
    if(mode === "preview") {
        return (
            <article>
                    <h2>Formations et diplomes</h2>
                    <ul>
                        <li class="exp">
                            <span class="periode">2017 - 2018</span>
                            <span class="desc">Certification Développeur Web Full Stack, OpenClassrooms</span>
                        </li>
                        <li class="exp">
                            <span class="periode">2015 - 2017</span>
                            <span class="desc">Master en Informatique. Université Pierre et Marie Curie, Paris</span>
                        </li>
                        <li class="exp">
                            <span class="periode">2012 - 2015</span>
                            <span class="desc">Licence en Informatique. Université C.Bernard Lyon 1</span>
                        </li>
                        <li class="exp">
                            <span class="periode">2010 - 2012</span>
                            <span class="desc">DUT Informatique. IUT de Lille, Lille</span>
                        </li>
                        <li class="exp">
                            <span class="periode">2007 - 2010</span>
                            <span class="desc">Baccalauréat Scientifique</span>
                        </li>
                    </ul>
                </article>
        )
    } else if (mode === "input") {
        return (
            <>
            {
                inputs.map(el => (
                    <></>
                ))
            }
                <div className="input-profile"><label htmlFor=""></label><input type="text" name="" id="" /></div>
            </>
        )
    }
}