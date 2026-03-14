function HomePage() {
  return (
    <div
      style={{
        flexDirection: 'column',
        alignItems: 'center',
        width: '100%',
        display: 'flex',
        justifyContent: 'center'
      }}
    >
    <h1>One bad guy be like</h1>
    <h6>Can I own Sian land?</h6>
      <button
        style={{
          color: 'white',
          fontFamily: 'monospace',
          width: '100%',
          background: 'green',
          padding: '1rem',
          fontSize: '8rem'
        }}
        onClick={() => alert('THANK YOU!')}
      >
        Yes
      </button>
      <button
        style={{
          color: 'white',
          fontFamily: 'monospace',
          width: '10%',
          background: 'red',
          padding: '1rem',
          fontSize: '1rem'
        }}
        onClick={() => alert('There will be Consequences!')}
      >
        No
      </button>
      <button
        style={{
          color: 'white',
          fontFamily: 'monospace',
          width: '30%',
          background: 'blue',
          padding: '1rem',
          fontSize: '2rem'
        }}
        onClick={() => {
          const name = prompt("Ha! You are too weak to escort me Oh and what is your name?");
          if (name) {
            alert('Grrrg ya majousty ' + name + ' who does not know how to say hi!');
          } else {
            alert('Ya Mister');
          }
        }}
      >
        Escort Him
      </button>
    </div>
  );
}