interface PropsOnClick {
    onClick?: React.MouseEventHandler
};


export function SendChat({ onClick }: PropsOnClick) {
    return <div>
        <button type="button" className="text-white bg-purple-500  hover:border-2 hover:border-emerald-500 hover:bg-purple-900  font-medium text-md rounded-2xl px-4 py-2.5 w-24 " onClick={onClick}> Send</button>
    </div>
}