import { Grid } from '@mui/material'
import { green } from '@mui/material/colors'
import React from 'react'

const Task1 = () => {
  return (
    <>
    <Grid container sx={{height:"100px", bgcolor:"red"}}></Grid>
    <Grid container sx={{height:"300px",bgcolor:"blue",display:"flex"}}>
        <Grid item size={{xs:12, sm:6, md:4, lg:3, xl:2}}sx={{bgcolor:"yellow"}}></Grid>
        <Grid item size={{xs:12, sm:6, md:4, lg:3, xl:2}} sx={{bgcolor:"brown"}}></Grid>
        <Grid item size={{xs:12, sm:6, md:4, lg:3, xl:2}}sx={{bgcolor:"green"}}></Grid>
        <Grid item size={{xs:12, sm:6, md:4, lg:3, xl:2}} sx={{bgcolor:"violet"}}></Grid>
        <Grid item size={{xs:12, sm:6, md:4, lg:3, xl:2}} sx={{bgcolor:"pink"}}></Grid>
        <Grid item size={{xs:12, sm:6, md:4, lg:3, xl:2}} sx={{bgcolor:"purple"}}></Grid>
    </Grid>

    <Grid container sx={{height:"200px",bgcolor:"orange",display:"flex",justifyContent:"center",alignItems:"center"}} >
    <Grid item size={{xs:12, sm:6, md:4, lg:3, xl:2}} sx={{bgcolor:"green",height:"150px"}}></Grid>
    <Grid item size={{xs:12, sm:6, md:4, lg:3, xl:2}} sx={{bgcolor:"gray",height:"150px"}}></Grid>
    </Grid>

    <Grid container sx={{height:"200PX",bgcolor:"blueviolet"}}>
        <Grid item size={{xs:12, sm:6, md:4, lg:3, xl:2}} sx={{bgcolor:"red"}}></Grid>
        <Grid item size={{xs:12, sm:6, md:4, lg:3, xl:2}} sx={{bgcolor:"yellow"}}></Grid>
        <Grid item size={{xs:12, sm:6, md:4, lg:3, xl:2}} sx={{bgcolor:"black"}}></Grid>
        <Grid item size={{xs:12, sm:6, md:4, lg:3, xl:2}} sx={{bgcolor:"pink"}}></Grid>
    </Grid>
    </>
  )
}

export default Task1
