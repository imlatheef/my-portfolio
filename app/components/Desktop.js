import Icon from './Icon'

export default function Desktop({ onIconClick }) {
  const icons = [
    { id: 'about', label: 'About', className: 'icon-about' },
    { id: 'projects', label: 'Projects', className: 'icon-projects' },
    { id: 'skills', label: 'Skills', className: 'icon-skills' },
    { id: 'contact', label: 'Contact', className: 'icon-contact' }
  ]

  return (
    <div className="desktop">
      {icons.map(icon => (
        <Icon
          key={icon.id}
          id={icon.id}
          label={icon.label}
          className={icon.className}
          onClick={() => onIconClick(icon.id)}
        />
      ))}
    </div>
  )
}