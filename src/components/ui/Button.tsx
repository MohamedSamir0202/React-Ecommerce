
type ButtonProps = {
    text: string,
    onClick?: () => void,
    className?: string
}

export default function Button({ text, onClick }: ButtonProps) {
    return (
        <button onClick={onClick} className="btn-primary">{text}</button>
    )
}