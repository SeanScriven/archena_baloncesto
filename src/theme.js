import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#031838", // dark navy
    },
    secondary: {
      main: "#007788", // teal
    },
    background: {
      default: "#ffffff",
      border: '#bdbdbd'
    },
    text: {
      primary: "#ffffff", // dark navy
      secondary: "#007788", // teal
      disabled: "#414141",
    }
  },
  typography: {
    fontFamily: `"Roboto", "Helvetica", "Arial", sans-serif`,
    h2: {
      fontWeight: 700,
      color: "#007788"
    },
    h4: {
      fontWeight: 700,
      color: "#007788"
    },
    h5: {
      fontWeight: 700,
      color: "#007788"
    },
    button: {
      textTransform: "none", // don't force uppercase
    },
  },
  components: {
    // Disable ripple + hover globally for all buttons
    MuiButtonBase: {
      defaultProps: {
        disableRipple: true
      },
      styleOverrides: {
        root: {
          "&:hover": {
            backgroundColor: "transparent" // remove hover background
          }
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none", // keep normal text case
        },
        containedSecondary: {
          backgroundColor: "#007788",
          color: "#fff",
          "&:hover": {
            backgroundColor: "#006666", // slightly darker teal
          },
        },
      },
    },
    MuiIconButton: {
      defaultProps: {
        disableRipple: true,
      },
      styleOverrides: {
        root: {
          "&:hover": {
            backgroundColor: "transparent",
          }
        }
      }
    },
    MuiListItem: {
      styleOverrides: {
        root: {
          "&:hover": {
            backgroundColor: "transparent"
          }
        }
      }
    },
    MuiListItemButton: {
      defaultProps: {
        disableRipple: true
      },
      styleOverrides: {
        root: {
          "&:hover": {
            backgroundColor: "transparent"
          }
        }
      }
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: "#9e9e9e",
          "&.Mui-focused": {
            color: "#9e9e9e",
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        input: {
          color: "#031838",
        },        
        root: {
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "#bdbdbd",
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#bdbdbd",
          },
          backgroundColor: "#fff",
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#bdbdbd",
            borderWidth: "2px",
          }
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: "outlined",
      },
    },
    MuiFormControlLabel: {
      styleOverrides: {
        label: {
          color: "#414141", // matches theme.palette.text.disabled
        },
      },
    },
    MuiCheckbox: {
      defaultProps: {
        disableRipple: true,
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          color: "#007788", // your secondary color
          textDecoration: "none",
          "&:hover": {
            textDecoration: "underline",
          },
        },
      },
    }
  }
});

export default theme;