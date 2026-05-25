import { useState } from 'react';

export default function Player({ name, symbol }) {
    const [ isEditing, setIsEditing ] = useState(false);

    function handleEditClick() {
        // isEditing ? false : true is the same as !isEditing.
        setIsEditing(!isEditing);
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