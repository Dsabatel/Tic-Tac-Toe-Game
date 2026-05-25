import { useState } from 'react';

export default function Player({ name, symbol }) {
    const [ isEditing, setIsEditing ] = useState(false);

    function handleEditClick() {
        // we shouldn't update the state directly, 
        // because React is scheduling the calls, state updates aren't immediate.
        // isEditing ? false : true is the same as !isEditing.
        // !isEditing => this shedules a state update to true
        // editing => !editing, this way we are sure that we are using the latest value of editing, even if there are multiple state updates scheduled.
        setIsEditing(editing => !editing);
    }

    let playerName = <span classaName='player-name'>{name}</span>;
    let btnCaption = 'Edit';

    if (isEditing) {
        playerName = <input type="text" value={name} required/>;
        btnCaption = 'Save';
    }
    
    return (
        <li>
            <span className='player'>
                {playerName}
                <span className='player-symbol'>{symbol}</span>
            </span>
            {/*We could also use isediting ? 'Save' : 'Edit'*/}
            <button onClick={handleEditClick}>{btnCaption}</button>
        </li>
    );
}