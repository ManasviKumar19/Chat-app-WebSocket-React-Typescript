interface PropsOnClick {
    onClick?: React.MouseEventHandler
};

// We define the type of onClick to make typeScript happy.
export function ButtonToJoinRoom({ onClick }: PropsOnClick) {
    return <div>
        <button type="button" className="text-white bg-cyan-700  hover:border-2 hover:border-emerald-500 hover:bg-green-500  font-medium  rounded-2xl text-sm px-4 py-2.5 " onClick={onClick}> Click to join room</button>
    </div>
}