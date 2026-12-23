import React, { useState } from 'react';
const HandleRadio = () => {
// const [gender, setGender] = useState('');
const [city, setCity] = useState('delhi');

  return (
    <>
      {/* <h1>Handle Radio Button</h1>

      <label htmlFor="male">Male:</label>
      <input type="radio" onChange={(e) => setGender(e.target.value)} checked={gender === 'male'} name="gender" value="male" />

      <label htmlFor="female">Female:</label>
      <input type="radio" onChange={(e) => setGender(e.target.value)} checked={gender === 'female'} name="gender" value="female" />

 */}
          <h1>Dropdown</h1>

          <select defaultValue={"delhi"} onChange={(e) => setCity(e.target.value)} value={city}>
            <option value="">Select City</option>
            <option value="delhi">Delhi</option>
            <option value="mumbai">Mumbai</option>
            <option value="bangalore">Bangalore</option>
          </select>

<h1>Selected City: {city}</h1>


    </>
  );
};

export default HandleRadio;
