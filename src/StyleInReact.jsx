// import './StyleIn.css';

// import Style from 'Style-Component';
export const Style = () => {
const isDark = true;


  return (
    <>
      {/* <div className='container'>
        <h1>Style in React jS</h1>
      </div> */}

<h1 className={isDark ? "dark" : "light"} > Theme Text </h1>


    </>
  );
};
