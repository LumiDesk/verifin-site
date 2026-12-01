import { useContent } from '../../features/locale/useContent'
import { Container } from '../ui/Container'

export function TrustStrip() {
  const content = useContent()

  return (
    <div className="border-t border-line bg-canvas">
      <Container>
        <ul className="grid grid-cols-2 gap-px bg-line lg:grid-cols-4">
          {content.trust.map((item, index) => (
            <li key={item.label} className="bg-canvas px-5 py-5">
              <p className="font-mono text-[10px] tracking-[0.16em] text-muted">
                {String(index + 1).padStart(2, '0')}
              </p>
              <p className="mt-2 text-sm font-medium text-ink">{item.label}</p>
              <p className="mt-1 text-xs text-muted">{item.detail}</p>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  )
}
