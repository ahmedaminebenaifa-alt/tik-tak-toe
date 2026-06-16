


export default function Square({content,onClick}) {
    return (
        <div className="square" onClick={onClick}>
            {content==='X' && <img alt={content} src="./assets/x-symbole.svg" />}
            {content==='O' && <img alt={content} src="./assets/o-symbole.svg" />}
        </div>
    )
}