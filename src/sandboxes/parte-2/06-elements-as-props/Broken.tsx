// Anti-patrón: Button que crece con una prop nueva por cada necesidad de configuración

type IconName = 'arrow' | 'check' | 'star'

interface ButtonProps {
  children: React.ReactNode
  iconLeftName?: IconName
  iconLeftColor?: string
  iconLeftSize?: 'sm' | 'md'
  iconRightName?: IconName
  iconRightIsAvatar?: boolean
  iconRightAvatarSrc?: string
  isLoading?: boolean
}

const Icon = ({ name, color, size }: { name: IconName; color?: string; size?: 'sm' | 'md' }) => {
  const icons = { arrow: '→', check: '✓', star: '★' }
  return (
    <span style={{ color: color ?? '#9ca3af', fontSize: size === 'sm' ? '0.75rem' : '1rem' }}>
      {icons[name]}
    </span>
  )
}

const BrokenButton = ({
  children,
  iconLeftName,
  iconLeftColor,
  iconLeftSize,
  iconRightName,
  iconRightIsAvatar,
  iconRightAvatarSrc,
  isLoading,
}: ButtonProps) => (
  <button style={btn} disabled={isLoading}>
    {iconLeftName && <Icon name={iconLeftName} color={iconLeftColor} size={iconLeftSize} />}
    <span>{isLoading ? 'Cargando…' : children}</span>
    {iconRightIsAvatar && iconRightAvatarSrc
      ? <img src={iconRightAvatarSrc} alt="" style={{ width: 20, height: 20, borderRadius: '50%' }} />
      : iconRightName && <Icon name={iconRightName} />
    }
  </button>
)

export const Broken = () => (
  <div style={container}>
    <p style={label}>
      Cada nueva necesidad añade 1-2 props nuevas a Button. La API es ingobernable.
    </p>

    <BrokenButton
      iconLeftName="arrow"
      iconLeftColor="#f87171"
      iconLeftSize="sm"
      iconRightName="check"
    >
      Siguiente
    </BrokenButton>

    <BrokenButton
      iconLeftName="star"
      iconLeftColor="#fbbf24"
      iconLeftSize="md"
      iconRightIsAvatar
      iconRightAvatarSrc="https://i.pravatar.cc/40"
      isLoading={false}
    >
      Guardar
    </BrokenButton>

    <pre style={{ fontSize: '0.75rem' }}>{`<Button
  iconLeftName="arrow"
  iconLeftColor="#f87171"
  iconLeftSize="sm"
  iconRightName="check"
>
  Siguiente
</Button>`}</pre>
  </div>
)

const container: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: '1rem' }
const btn: React.CSSProperties = {
  display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
  background: '#3730a3', color: '#e0e7ff', padding: '0.5rem 1.25rem', fontWeight: 600, borderRadius: 6,
}
const label: React.CSSProperties = { fontSize: '0.8rem', color: '#6b7280' }
