import { createContext, useContext } from "react";

const UserContext = createContext();

export function Profile() {
    const user = useContext(UserContext);

    return <h1>{user}</h1>;
}

function Context() {
    return (
        <UserContext.Provider value="Jeetendra">
            <Profile />
        </UserContext.Provider>
    );
}

export default Context;
