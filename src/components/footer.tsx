export default function Footer() {
  return (
    <footer className="border-t border-black/5 mt-16">
      <div className="container py-12 grid gap-8 md:grid-cols-4 text-sm">
        <div className="space-y-2">
          <h3 className="font-semibold">Customer Care</h3>
          <ul className="space-y-1 text-black/70">
            <li>Shipping</li>
            <li>Returns</li>
            <li>FAQ</li>
          </ul>
        </div>
        <div className="space-y-2">
          <h3 className="font-semibold">About</h3>
          <ul className="space-y-1 text-black/70">
            <li>Our Story</li>
            <li>Sustainability</li>
            <li>Careers</li>
          </ul>
        </div>
        <div className="space-y-2">
          <h3 className="font-semibold">Follow</h3>
          <ul className="space-y-1 text-black/70">
            <li>Instagram</li>
            <li>TikTok</li>
            <li>Facebook</li>
          </ul>
        </div>
        <div className="space-y-2">
          <h3 className="font-semibold">Newsletter</h3>
          <p className="text-black/70">Be the first to know about drops and deals.</p>
          <form className="flex gap-2">
            <input className="border border-black/10 rounded-md px-3 py-2 w-full" placeholder="Email address" />
            <button className="btn btn-primary">Join</button>
          </form>
        </div>
      </div>
      <div className="border-t border-black/5">
        <div className="container py-6 text-xs text-black/60 flex items-center justify-between">
          <p>© {new Date().getFullYear()} VO Tees</p>
          <p>Terms · Privacy</p>
        </div>
      </div>
    </footer>
  );
}


