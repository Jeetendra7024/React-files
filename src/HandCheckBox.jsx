import React from "react";
import { useState } from "react";

const Skills = () => {
  const [skills, setSkills] = useState({
    php: false,
    javascript: false,
    python: false,
  });

  const handleChange = (event) => {
    event.target.checked
      ? setSkills({ ...skills, [event.target.name]: true })
      : setSkills({ ...skills, [event.target.name]: false });
  };
  return (
    <>
      <h1>{Object.keys(skills).filter(key => skills[key]).join(', ')}</h1>
      <label htmlFor="php">PHP:</label>
      <input
        type="checkbox"
        id="php"
        name="php"
        value="php"
        onChange={handleChange}
        checked={skills.php}
      />
      <br />
      <label htmlFor="javascript">JavaScript:</label>
      <input
        type="checkbox"
        id="javascript"
        name="javascript"
        value="javascript"
        onChange={handleChange}
        checked={skills.javascript}
      />
      <br />
      <label htmlFor="python">Python:</label>
      <input
        type="checkbox"
        id="python"
        name="python"
        value="python"
        onChange={handleChange}
        checked={skills.python}
      />
    </>
  );
};
export default Skills;
