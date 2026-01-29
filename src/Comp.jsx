import React,{useState} from 'react'
const Comp=()=>
{
const[count,setCount]= useState(0);
const HandleClickAdd =()=>
{
  setCount(count+1);
}
const HandleClickSubtract =()=>
{
  if(count <= 0){
    alert('Count cannot go below zero!');
  } else {
    setCount(count-1);
  }
}
const HandleClickReset =()=>
{
  setCount(0);
}

const containerStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  fontFamily: 'Arial, sans-serif',
};

const displayStyle = {
  fontSize: '72px',
  fontWeight: 'bold',
  color: '#fff',
  marginBottom: '30px',
  textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
};

const buttonContainerStyle = {
  display: 'flex',
  gap: '15px',  
};

const buttonStyle = (color) => ({
  padding: '12px 24px',
  fontSize: '18px',
  fontWeight: 'bold',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  color: '#fff',
  backgroundColor: color,
  boxShadow: '0 4px 6px rgba(0,0,0,0.2)',
});

const buttonHoverStyle = {
  transform: 'translateY(-2px)',
  boxShadow: '0 6px 12px rgba(0,0,0,0.3)',
};

  return (
    <div style={containerStyle}>
      <p style={displayStyle}>{count}</p>
      <div style={buttonContainerStyle}>
        <button 
          onClick={HandleClickAdd}
          style={buttonStyle('#10b981')}
          onMouseEnter={(e) => Object.assign(e.target.style, buttonHoverStyle)}
          onMouseLeave={(e) => Object.assign(e.target.style, {transform: 'translateY(0)'})}
        >
          +
        </button>
        <button 
          onClick={HandleClickSubtract}
          style={buttonStyle('#ef4444')}
          onMouseEnter={(e) => Object.assign(e.target.style, buttonHoverStyle)}
          onMouseLeave={(e) => Object.assign(e.target.style, {transform: 'translateY(0)'})}
        >
          -
        </button>
        <button 
          onClick={HandleClickReset}
          style={buttonStyle('#f59e0b')}
          onMouseEnter={(e) => Object.assign(e.target.style, buttonHoverStyle)}
          onMouseLeave={(e) => Object.assign(e.target.style, {transform: 'translateY(0)'})}
        >
          Reset
        </button>
      </div>
    </div>

  )
}

export default Comp 