import { useHead } from '@unhead/react'

function Home() {
  useHead({
    title: 'Karatu - Home',
    meta: [
      { name: 'description', content: 'Home page' },
    ],
  })
  return (
    <div>
      <h1 className='text-4xl font-bold'>Home</h1>
      <div className="stats shadow">
        <div className="stat">
          <div className="stat-title">Total Page Views</div>
          <div className="stat-value">89,400</div>
          <div className="stat-desc">21% more than last month</div>
        </div>
      </div>
      <div className="toast">
        <div className="alert alert-info">
          <span>New message arrived.</span>
        </div>
      </div>
      <div className="tooltip">
  <div className="tooltip-content">
    <div className="animate-bounce text-orange-400 -rotate-10 text-2xl font-black">Wow!</div>
  </div>
  <button className="btn">Hover me</button>
</div>
    </div>
  )
}

export default Home
