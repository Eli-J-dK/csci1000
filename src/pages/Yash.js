export default function YashPage() {
  return (
    <div className='container'>
      <title>Yash - About Me</title>
      <link rel='icon' href='/favicon.ico' />

      <main>
        <div className='underline'>
          <h1 className='title'>Hey, I'm Yash!</h1>
        </div>

        <img
          className='pic'
          src='https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80'
          alt='Yash coding setup'
        />

        <p className='description'>
          My name is Yash. I'm learning to collaborate with peers in CSCI 1000 using Github.
          I hope to get a better sense of how to use github and how collaboration works here.
          Outside of school, I like watching Youtube, playing random games, and relaxing.
        </p>

        <a className='button' href='/'>
          <p>Back to Home Page</p>
        </a>
      </main>

      <style jsx>{`
        .container {
          min-height: 100vh;
          padding: 0 0.5rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          max-width: 60rem;
          margin: auto;
        }

        main {
          padding: 5rem 0;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }

        .title {
          margin: 0;
          line-height: 1.15;
          font-size: 4rem;
          text-align: center;
        }

        .underline {
          border-bottom: 3px solid #0070f3;
          padding-bottom: 0.5rem;
          margin-bottom: 1.5rem;
        }

        .description {
          line-height: 1.6;
          font-size: 1.4rem;
          text-align: center;
          max-width: 48rem;
          margin: 1.5rem 0;
        }

        .pic {
          height: 350px;
          width: 450px;
          object-fit: cover;
          border-radius: 12px;
        }

        .button {
          padding: 0.5rem 1.25rem;
          text-align: center;
          color: inherit;
          text-decoration: none;
          border: 1px solid #eaeaea;
          border-radius: 10px;
          transition: color 0.15s ease, border-color 0.15s ease;
        }

        .button:hover,
        .button:focus,
        .button:active {
          color: #0070f3;
          border-color: #0070f3;
        }

        .button p {
          font-size: 1rem;
          font-weight: 600;
          margin: 0.25rem 0;
        }
      `}</style>

      <style jsx global>{`
        html,
        body {
          padding: 0;
          margin: 0;
          font-family: -apple-system, BlinkMacSystemFont, Segoe UI, Roboto,
            Oxygen, Ubuntu, Cantarell, Fira Sans, Droid Sans, Helvetica Neue,
            sans-serif;
        }

        * {
          box-sizing: border-box;
        }
      `}</style>
    </div>
  );
}