
import {useState} from 'react';
import {Box,Paper,List,ListItemButton,ListItemText,Typography,TextField,Button} from '@mui/material';
import {supabase} from '../services/supabase';
import {useNavigate} from 'react-router-dom';

const users=['Alice','Bob','Charlie','David','Emma','Frank','Grace','Henry','Isla','Jack'];

export default function Dashboard(){
const [selected,setSelected]=useState(users[0]);
const [messages,setMessages]=useState([]);
const [msg,setMsg]=useState('');
const nav=useNavigate();

const send=()=>{
 if(!msg) return;
 setMessages([...messages,{user:selected,text:msg}]);
 setMsg('');
 };

const logout=async()=>{
 await supabase.auth.signOut();
 nav('/');
};

return <Box sx={{display:'flex',height:'100vh',p:2,gap:2}}>
<Paper sx={{width:300,p:2}}>
<Typography variant='h6'>Users</Typography>
<List>
{users.map(u=><ListItemButton key={u} selected={u===selected} onClick={()=>setSelected(u)}><ListItemText primary={u}/></ListItemButton>)}
</List>
<Button fullWidth color='error' onClick={logout}>Sign Out</Button>
</Paper>

<Paper sx={{flex:1,p:2,display:'flex',flexDirection:'column'}}>
<Typography variant='h6'>Chat with {selected}</Typography>
<Box sx={{flex:1,overflow:'auto'}}>
{messages.filter(m=>m.user===selected).map((m,i)=><Typography key={i}>{m.text}</Typography>)}
</Box>
<Box sx={{display:'flex',gap:1}}>
<TextField fullWidth value={msg} onChange={e=>setMsg(e.target.value)}/>
<Button variant='contained' onClick={send}>Send</Button>
</Box>
</Paper>
</Box>
}
