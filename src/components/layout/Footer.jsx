import { Gamepad2 } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-black border-t border-gray-900 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <Gamepad2 className="h-6 w-6 text-gray-600" />
          <span className="text-xl font-bold text-gray-600">ByteHub</span>
        </div>
        <p className="text-gray-600 text-sm">
          © 2026 ByteHub. Todos los derechos reservados.
        </p>
        <div className="flex gap-6">
          <a href="#" className="text-gray-600 hover:text-bytehub-green transition-colors">Twitter</a>
          <a href="#" className="text-gray-600 hover:text-bytehub-green transition-colors">Instagram</a>
          <a href="#" className="text-gray-600 hover:text-bytehub-green transition-colors">Discord</a>
        </div>
      </div>
    </footer>
  )
}
