// NavbarComp.jsx
import * as React from 'react';
import {styled} from '@mui/material/styles';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import InputBase from '@mui/material/InputBase';
import Badge from '@mui/material/Badge';
import MenuItem from '@mui/material/MenuItem';
import Menu from '@mui/material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsIcon from '@mui/icons-material/Notifications';
import MoreIcon from '@mui/icons-material/MoreVert';
import {Avatar, Stack, Switch} from '@mui/material';

// SEARCH BAR FIXED
const SearchRoot = styled ('div') (({theme}) => ({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  borderRadius: 20,
  backgroundColor: '#f1f0ed',
  width: 330,
  height: 36,
  paddingLeft: 12,
  paddingRight: 8,
  [theme.breakpoints.down ('sm')]: {
    width: '100%',
    maxWidth: 240,
  },
}));

const SearchIconWrapper = styled ('div') (() => ({
  width: 2,
  height: 28,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  pointerEvents: 'none',
  color: '#575654',
}));

const StyledInputBase = styled (InputBase) (() => ({
  marginLeft: 8,
  flex: 1,
  color: '#575654',
  fontSize: 14,
  '& .MuiInputBase-input': {
    padding: 0,
  },
}));

// SWITCH
const AntSwitch = styled (Switch) (() => ({
  width: 45,
  height: 29,
  padding: 0,
  display: 'flex',
  '& .MuiSwitch-switchBase': {
    padding: 2,
    '&.Mui-checked': {
      transform: 'translateX(18px)',
      color: '#1976D2',
      '& + .MuiSwitch-track': {
        opacity: 1,
        backgroundColor: '#eaedf1ff',
      },
    },
  },
  '& .MuiSwitch-thumb': {
    width: 22,
    height: 22,
  },
  '& .MuiSwitch-track': {
    borderRadius: 19,
    backgroundColor: 'rgba(16, 13, 13, 0.25)',
    opacity: 1,
  },
}));

export default function NavbarComp () {
  const [profileAnchor, setProfileAnchor] = React.useState (null);
  const [mobileMenuAnchor, setMobileMenuAnchor] = React.useState (null);

  const isProfileOpen = Boolean (profileAnchor);
  const isMobileOpen = Boolean (mobileMenuAnchor);

  // PROFILE MENU OPEN/CLOSE
  const handleProfileOpen = e => setProfileAnchor (e.currentTarget);
  const handleProfileClose = () => setProfileAnchor (null);

  // MOBILE MENU OPEN/CLOSE
  const handleMobileOpen = e => setMobileMenuAnchor (e.currentTarget);
  const handleMobileClose = () => setMobileMenuAnchor (null);

  // PROFILE DROPDOWN (Desktop + Mobile)
  const profileMenu = (
    <Menu
      anchorEl={profileAnchor}
      open={isProfileOpen}
      onClose={handleProfileClose}
      anchorOrigin={{vertical: 'bottom', horizontal: 'right'}}
      transformOrigin={{vertical: 'top', horizontal: 'right'}}
    >
      <MenuItem onClick={handleProfileClose}>Profile</MenuItem>
      <MenuItem onClick={handleProfileClose}>My account</MenuItem>
    </Menu>
  );

  // MOBILE MENU
  const mobileMenu = (
    <Menu
      anchorEl={mobileMenuAnchor}
      open={isMobileOpen}
      onClose={handleMobileClose}
      anchorOrigin={{vertical: 'bottom', horizontal: 'right'}}
      transformOrigin={{vertical: 'top', horizontal: 'right'}}
    >
      <MenuItem>
        <IconButton size="small">
          <Badge badgeContent={17} color="info">
            <NotificationsIcon fontSize="small" />
          </Badge>
        </IconButton>
        Notifications
      </MenuItem>

      <MenuItem onClick={handleProfileOpen}>
        <IconButton size="small">
          <Avatar
            alt="User"
            src="https://omnimetrics-dashboard.netlify.app/static/media/userpictwo.bc5ca5d4c374099c499e.jpg"
            sx={{width: 28, height: 28}}
          />
        </IconButton>
        Profile
      </MenuItem>
    </Menu>
  );

  return (
    <Box sx={{flexGrow: 1}}>
      <AppBar
        position="static"
        sx={{
          bgcolor: 'white',

          boxShadow: '0px 6px 6px rgba(0,0,0,0.15)',
        }}
      >
        <Toolbar sx={{minHeight: 64}}>
          {/* Logo */}
          <Typography
            variant="h6"
            sx={{color: 'black', fontWeight: 600, mr: 2}}
          >
            OmniMetrics
          </Typography>

          {/* RIGHT SECTION */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              ml: 'auto',
              gap: 2,
            }}
          >
            {/* SEARCH BAR */}
            <SearchRoot>
              <SearchIconWrapper />
              <StyledInputBase placeholder="Search…" />
              <IconButton
                size="small"
                sx={{
                  ml: 1,
                  width: 60,
                  height: 33,
                  borderRadius: 15,
                  bgcolor: '#1976D2',
                  '&:hover': {bgcolor: '#177ddc'},
                }}
              >
                <SearchIcon sx={{color: 'white', fontSize: 18}} />
              </IconButton>
            </SearchRoot>

            {/* SWITCH */}
            <Stack direction="row" alignItems="center">
              <AntSwitch defaultChecked />
            </Stack>

            {/* DESKTOP MENU */}
            <Box sx={{display: {xs: 'none', md: 'flex'}, gap: 1}}>
              <IconButton>
                <Badge badgeContent={17} color="info">
                  <NotificationsIcon />
                </Badge>
              </IconButton>

              <IconButton onClick={handleProfileOpen}>
                <Avatar
                  src="https://omnimetrics-dashboard.netlify.app/static/media/userpictwo.bc5ca5d4c374099c499e.jpg"
                  sx={{width: 32, height: 32}}
                />
              </IconButton>
            </Box>

            {/* MOBILE MENU */}
            <Box sx={{display: {xs: 'flex', md: 'none'}, gap: 1}}>
              {/* Avatar */}
              <IconButton onClick={handleMobileOpen}>
                <Avatar
                  src="https://omnimetrics-dashboard.netlify.app/static/media/userpictwo.bc5ca5d4c374099c499e.jpg"
                  sx={{width: 32, height: 32}}
                />
              </IconButton>

              {/* 3 Dots */}
              <IconButton onClick={handleMobileOpen}>
                <MoreIcon />
              </IconButton>
            </Box>

            {/* USER NAME */}
            <Typography sx={{color: 'black', fontSize: 14}}>
              User Name
            </Typography>
          </Box>
        </Toolbar>
      </AppBar>

      {profileMenu}
      {mobileMenu}
    </Box>
  );
}
