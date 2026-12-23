export function ConditionalRed() {
    const isLoggedIn = true;

    return (
        <>
            {isLoggedIn ? (
                <h1>Welcome</h1>
            ) : (
                <h1>Please Login</h1>
            )}
     
       

        </>
    );
}