// Patrón correcto: Button acepta elements directamente

interface ButtonProps {
  children: React.ReactNode
  iconLeft?: React.ReactNode
  iconRight?: React.ReactNode
  isLoading?: boolean
}

const FixedButton = ({ children, iconLeft, iconRight, isLoading }: ButtonProps) => (
  <button style={btn} disabled={isLoading}>
    {iconLeft}
    <span>{isLoading ? 'Cargando…' : children}</span>
    {iconRight}
  </button>
)

const ArrowIcon = ({ color = '#9ca3af', size = '1rem' }: { color?: string; size?: string }) => (
  <span style={{ color, fontSize: size }}>→</span>
)

const CheckIcon = () => <span style={{ color: '#4ade80' }}>✓</span>

const StarIcon = ({ color = '#fbbf24' }: { color?: string }) => (
  <span style={{ color, fontSize: '1rem' }}>★</span>
)

const Avatar = ({ src }: { src: string }) => (
  <img src={src} alt="" style={{ width: 20, height: 20, borderRadius: '50%' }} />
)

export const Fixed = () => (
  <div style={container}>
    <p style={label}>
      Button tiene 4 props y escala a cualquier combinación sin tocar su código.
    </p>

    <FixedButton
      iconLeft={<ArrowIcon color="#f87171" size="0.75rem" />}
      iconRight={<CheckIcon />}
    >
      Siguiente
    </FixedButton>

    <FixedButton
      iconLeft={<StarIcon color="#fbbf24" />}
      iconRight={<Avatar src="https://i.pravatar.cc/40" />}
    >
      Guardar
    </FixedButton>

    <pre style={{ fontSize: '0.75rem' }}>{`<Button
  iconLeft={<ArrowIcon color="#f87171" size="sm" />}
  iconRight={<CheckIcon />}
>
  Siguiente
</Button>`}</pre>
  </div>
)

const container: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: '1rem' }
const btn: React.CSSProperties = {
  display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
  background: '#14532d', color: '#86efac', padding: '0.5rem 1.25rem', fontWeight: 600, borderRadius: 6,
}
const label: React.CSSProperties = { fontSize: '0.8rem', color: '#6b7280' }
