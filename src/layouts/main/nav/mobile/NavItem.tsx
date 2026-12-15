// next
import NextLink from 'next/link';
// @mui
import { Link, ListItemText, ListItemIcon, IconButton, Box } from '@mui/material';
// components
import Iconify from '../../../../components/iconify';
//
import { NavItemMobileProps } from '../types';
import { ListItem } from './styles';

// ----------------------------------------------------------------------

export default function NavItem({
  item,
  open,
  active,
  isExternalLink,
  onToggle,
  ...other
}: NavItemMobileProps) {
  const { title, path, icon, children } = item;

  const renderContent = (
    <ListItem active={active} {...other}>
      <ListItemIcon>{icon}</ListItemIcon>
      <ListItemText disableTypography primary={title} />
    </ListItem>
  );

  // External link
  if (isExternalLink) {
    return (
      <Link href={path} target="_blank" rel="noopener" underline="none">
        {renderContent}
      </Link>
    );
  }

  // Parent item with children: title navigates, arrow toggles
  if (children) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Link
          component={NextLink}
          href={path}
          underline="none"
          sx={{ flexGrow: 1, minWidth: 0 }}
        >
          {renderContent}
        </Link>

        <IconButton
          onClick={onToggle}
          aria-label={`Toggle ${title} submenu`}
          aria-expanded={!!open}
          size="small"
          sx={{ mr: 1 }}
        >
          <Iconify
            width={16}
            icon={open ? 'eva:arrow-ios-downward-fill' : 'eva:arrow-ios-forward-fill'}
          />
        </IconButton>
      </Box>
    );
  }

  // Default link
  return (
    <Link component={NextLink} href={path} underline="none">
      {renderContent}
    </Link>
  );
}
