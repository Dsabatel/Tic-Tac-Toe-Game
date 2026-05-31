import { useState } from 'react';

export default function Player({ initialName, symbol, isActive, onChangeName }) {
    const [playerName, setPlayerName] = useState(initialName);
    const [isEditing, setIsEditing] = useState(false);

    function handleEditClick() {
        if (isEditing && !playerName.trim()) {
            alert('El nombre del jugador no puede estar vacío.');
            return;
        }

        // we shouldn't update the state directly, 
        // because React is scheduling the calls, state updates aren't immediate.
        // isEditing ? false : true is the same as !isEditing.
        // !isEditing => this shedules a state update to true
        // editing => !editing, this way we are sure that we are using the latest value of editing, even if there are multiple state updates scheduled.
        setIsEditing(editing => !editing);

        if (isEditing) {
            onChangeName(symbol, playerName);
        }
    }

    function handleChange(event) {
        setPlayerName(event.target.value);
    }

    let editablePlayerName = <span className='player-name'>{playerName}</span>;
    let btnCaption = 'Edit';

    if (isEditing) {
        editablePlayerName = <input type="text" value={playerName} onChange={handleChange} />;
        btnCaption = 'Save';
    }

    return (
        <li className={isActive ? 'active' : undefined}>
            <span className='player'>
                {editablePlayerName}
                <span className='player-symbol'>{symbol}</span>
            </span>
            {/*We could also use isediting ? 'Save' : 'Edit'*/}
            <button onClick={handleEditClick}>{btnCaption}</button>
        </li>
    );
}