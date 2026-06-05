
import {useState} from 'react';
import {Box,Card,CardContent,Typography,TextField,Button} from '@mui/material';
import {supabase} from '../services/supabase';
import {useNavigate} from 'react-router-dom';

export default function Signup(){
const [email,setEmail]=useState('');
const [password,setPassword]=useState('');
const nav=useNavigate();

const signup = async () => {

  const { data, error } =
    await supabase.auth.signUp({
      email,
      password
    });

  if (error) {
    alert(error.message);
    return;
  }

  const user = data.user;

  if (user) {

    await supabase
      .from("profiles")
      .insert({
        id: user.id,
        email: user.email
      });

    nav("/");
  }
};
return <Box sx={{display:'flex',justifyContent:'center',alignItems:'center',height:'100vh'}}>
<Card sx={{width:400}}><CardContent>
<Typography variant='h4'>Signup</Typography>
<TextField fullWidth margin='normal' label='Email' onChange={e=>setEmail(e.target.value)}/>
<TextField fullWidth margin='normal' label='Password' type='password' onChange={e=>setPassword(e.target.value)}/>
<Button fullWidth variant='contained' onClick={signup}>Create Account</Button>
</CardContent></Card></Box>
}
