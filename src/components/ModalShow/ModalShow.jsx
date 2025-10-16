import { description } from "./miniDescription"
function WayToTeach (props) {
    return (
        <>
        <div>
            <p>{props.title}</p>
            <span>{props.paragraph}</span>
        </div>
        </>
    )
}
export default function ModalShow () {
    return (
        <>
            <WayToTeach {...description[0]}></WayToTeach>
        </>
    )
}