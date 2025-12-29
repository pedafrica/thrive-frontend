import { Dialog, DialogContent, IconButton, useMediaQuery, Box } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Close as CloseIcon } from '@mui/icons-material';
import React, { useRef, useEffect } from 'react';

interface VideoModalProps {
  open: boolean;
  onClose: VoidFunction;
  videoUrl: string;
  /** CSS value for mobile max-height (e.g. '60vh' or '400px'). Defaults to 'auto'. */
  mobileMaxHeight?: string | number;
  /** CSS value for desktop max-height. Defaults to '80vh'. */
  desktopMaxHeight?: string | number;
}

const VideoModal = ({
  open,
  onClose,
  videoUrl,
  mobileMaxHeight = 'auto',
  desktopMaxHeight = '80vh',
}: VideoModalProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));

  useEffect(() => {
    if (open && videoRef.current) {
      try {
        videoRef.current.currentTime = 0;
        videoRef.current.muted = true; // improves autoplay reliability on mobile
        const playPromise = videoRef.current.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise.catch(() => {});
        }
      } catch (e) {
        // ignore
      }
    }

    if (!open && videoRef.current) {
      try {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      } catch (e) {
        // ignore
      }
    }
  }, [open]);

  return (
    <Dialog 
      fullScreen={fullScreen} 
      open={open} 
      onClose={onClose} 
      maxWidth="lg"
      PaperProps={{
        sx: {
          backgroundColor: 'transparent',
          backgroundImage: 'none',
          boxShadow: 'none',
        }
      }}
    >
      <DialogContent sx={{ pt: 2, display: 'flex', justifyContent: 'center', backgroundColor: 'transparent', padding: fullScreen ? 0 : 2, position: 'relative' }}>
        <IconButton
          onClick={onClose}
          sx={{
            position: 'absolute',
            top: fullScreen ? 16 : 8,
            right: fullScreen ? 16 : 8,
            zIndex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            color: 'white',
            '&:hover': {
              backgroundColor: 'rgba(0, 0, 0, 0.7)',
            },
          }}
        >
          <CloseIcon />
        </IconButton>
        <video
          ref={videoRef}
          playsInline
        //   muted
          controls
          autoPlay
          style={{
            width: '100%',
            height: 'auto',
            // allow caller to control mobile/desktop maxHeight
            maxHeight: fullScreen ? mobileMaxHeight : desktopMaxHeight,
            borderRadius: 8,
            objectFit: 'contain',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
          }}
        >
          <source src={videoUrl} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </DialogContent>
    </Dialog>
  );
};

export default VideoModal;
