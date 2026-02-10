import { ChangeEvent } from 'react';

// All this for type handling in typeScript. Pain in ***.
type propsOnChange = {
    onChange: (event: ChangeEvent<HTMLInputElement>) => void;
};

export function InputBoxToJoinRoom({ onChange }: propsOnChange) {

    return <div>
        <input type="text" className="bg-slate-100 border rounded-2xl border-default-medium text-heading text-sm rounded-base  block w-full px-2.5 py-2 pb-2 shadow-xs placeholder:text-body" placeholder="Enter room ID" onChange={onChange} required />
    </div>
}