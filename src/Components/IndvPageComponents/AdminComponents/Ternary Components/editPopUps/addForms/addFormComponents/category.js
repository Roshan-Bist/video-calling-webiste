import { MovieInputFields, MusicInputFields, SportsInputFields, DefaultInputFields } from "../../../../Secondary Components/Events/EventComponents/inputFields";

const Category = ({ edit, category, setCategory, artists, setArtists, cast, setCast, crew, setCrew, summary, setSummary, timeRemaining, setTimeRemaining }) => {

    const MovieCategory = () => {
        return (
            <><select onChange={(e) => setCategory(e.target.value)}>
                <option value="Movie" selected> Movies </option>
                <option value="Music"> Music </option>
                <option value="Sports"> Sports </option>
                <option value="Default"> Others </option>
            </select><br /></>
        )
    }
    const MusicCategory = () => {
        return (
            <><select onChange={(e) => setCategory(e.target.value)}>
                <option value="Movie"> Movies </option>
                <option value="Music" selected> Music </option>
                <option value="Sports"> Sports </option>
                <option value="Default"> Others </option>
            </select><br /></>
        )

    }
    const SportsCategory = () => {
        return (
            <><select onChange={(e) => setCategory(e.target.value)}>
                <option value="Movie"> Movies </option>
                <option value="Music"> Music </option>
                <option value="Sports" selected> Sports </option>
                <option value="Default"> Others </option>
            </select><br /></>
        )

    }
    const DefaultCategory = () => {
        return (
            <><select onChange={(e) => setCategory(e.target.value)}>
                <option value="Movie"> Movies </option>
                <option value="Music"> Music </option>
                <option value="Sports"> Sports </option>
                <option value="Default" selected> Others </option>
            </select><br /></>
        )

    }
    return (
        <form className="eventAdditionForm">
            <h6 className="greyDark boldIt"> CATEGORY </h6>
            {category === "Default" ? <DefaultCategory /> : category === "Sports" ? <SportsCategory /> : category === "Music" ? <MusicCategory /> : <MovieCategory />}

            {category === "Movie" ? <MovieInputFields artists={artists} cast={cast} crew={crew} setArtists={setArtists} setCast={setCast} setCrew={setCrew} summary={summary} setSummary={setSummary} /> : category === "Music" ? <MusicInputFields summary={summary} setSummary={setSummary} artists={artists} setArtists={setArtists} /> : category === "Sports" ? <SportsInputFields summary={summary} setSummary={setSummary} timeRemaining={timeRemaining} setTimeRemaining={setTimeRemaining} /> : <DefaultInputFields artists={artists} setArtists={setArtists} cast={cast} setCast={setCast} crew={crew} setCrew={setCrew} summary={summary} setSummary={setSummary} />}
        </form>
    )
}
export default Category;