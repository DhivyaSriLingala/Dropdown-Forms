import { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import "./index.css"
function App() {
  const [data, setData] = useState([]);
  const [getCountry, setCountry] = useState();
  const [selectedCountryName, setSelectedCountryName] = useState("");
  const [getState, setState] = useState([]);
  const [selectedState, setSelectedState] = useState("");
  const [selectedStateName, setSelectedStateName] = useState("");
  const [cities, setCities] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios.get('https://pkgstore.datahub.io/core/world-cities/world-cities_json/data/5b3dd46ad10990bca47b04b4739a02ba/world-cities_json.json')
      .then(res => setData(res.data))
      .catch(err => console.log(err));
  }, []);
  

  const firstNameRef = useRef(null);
  const lastNameRef = useRef(null);
  const mobileNumberRef = useRef(null);
  const emailRef = useRef(null);
  const cityRef = useRef(null);

  const countryOptions = Array.from(new Set(data.map(item => item.country))).sort();
  const handleCountry = (e) => {
    const selectedCountry = e.target.value;
    setCountry(selectedCountry);
    const states = Array.from(new Set(data.filter(state => state.country === selectedCountry).map(state => state.subcountry))).sort();
    setState(states);
    setSelectedState("");
    setCities([]);
  };

  const handleState = (e) => {
    const selectedStateValue = e.target.value;
    setSelectedState(selectedStateValue);
    const selectedCities = data.filter(city => city.subcountry === selectedStateValue).map(city => city.name).sort();
    setCities(selectedCities);
  };

  const handleSubmit = () => {
    if (!firstNameRef.current.value || !lastNameRef.current.value || !mobileNumberRef.current.value ||
      !emailRef.current.value || !getCountry || !selectedState || !cities) {
    alert('Please fill in all mandatory fields.');
    return;
      }
      const firstName = firstNameRef.current.value.trim();
      const lastName = lastNameRef.current.value.trim();
      const nameRegex = /^[A-Za-z\s]+$/;
  
      if (!firstName || !lastName) {
        alert('Please enter both first name and last name.');
        return;
      }
      if (firstName.length < 2 || lastName.length < 2) {
        alert('First name and last name must be at least 2 characters long.');
        return;
      }
  
      if (!firstName.match(nameRegex) || !lastName.match(nameRegex)) {
        alert('Invalid First name or Last name.Only letters and spaces are allowed.');
        return;
      } 
    // Regular expression to validate email format
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  // Regular expression to validate mobile number format (10 digits)
  const mobileRegex = /^\d{10}$/;
  if (!emailRef.current.value.match(emailRegex)) {
    alert('Please enter a valid email address.');
    return;
  }

  if (!mobileNumberRef.current.value.match(mobileRegex)) {
    alert('Please enter a valid 10-digit mobile number.');
    return;
  }
    const formData = {
      firstName: firstNameRef.current.value,
      lastName: lastNameRef.current.value,
      mobileNumber: mobileNumberRef.current.value,
      email: emailRef.current.value,
      country: getCountry, // get the value from the input field
      countryName: data.find(item => item.country === getCountry)?.country || '',
      state: selectedState,
      stateName: data.find(item => item.subcountry === selectedState)?.subcountry || '',
      city: cityRef.current.value, // get the value from the input field
    };


    axios.post('http://localhost:3001/api/saveData', formData)
      .then(response => {
          console.log(response.data);
          if(response.data.error==='User already exists'){
            setMessage('User already exists');
          } 
         else {
          setMessage('Data Saved Successfully');
        }
      })
      .catch(error => {
        console.error(error);
        setMessage('User already exists'); // optional: handle error response
      });
  };

  return (
    <div  class="container">
      <div>
        <label>First Name</label><br />
        <input type="text" name="First Name" placeholder="Enter your First Name" ref={firstNameRef} required/>
      </div>
      <div>
        <label>Last Name</label><br />
        <input type="text" name="Last Name" placeholder="Enter your Last Name" ref={lastNameRef} required/>
      </div>
      <div>
        <label>Mobile Number</label><br />
        <input type="tel" name="Mobile Number" placeholder="Enter your Mobile Number" ref={mobileNumberRef} required/>
      </div>
      <div>
        <label>Email</label><br />
        <input type="email" name="Email" placeholder="Enter your Email" ref={emailRef} required/>
      </div>
      <div>
        <label>Country</label><br />
        <select onChange={(e) => handleCountry(e)}>
          <option value="">Select Country</option>
          {countryOptions.map((country, index) => (
            <option key={index} value={country}>{country}</option>
          ))}
        </select>
      </div>
      <div>
        <label>State</label><br />
        <select onChange={(e) => handleState(e)}>
          <option value="">Select State</option>
          {getState.map((state, index) => (
            <option key={index} value={state}>{state}</option>
          ))}
        </select>
      </div>
      <div>
        <label>City</label><br />
        <select ref={cityRef}>
          <option value="">Select City</option>
          {cities.map(city => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
      </div>
      <div><br />
        <input className="btn" type="submit" value="Submit" onClick={handleSubmit} />
        <p>{message}</p>
      </div>
    </div>
  );
}

export default App;