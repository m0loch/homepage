import React from 'react';
import { styled } from '@mui/system';

import TextSection from './common/textSection';
import MainText from './common/mainText';

const StyledContainer = styled('div')(
    () => ({
        display: "flex",
        flexDirection: "column",
        gap: "10px",
    })
);

function calcAge() {
    const today = new Date();
    const bday = new Date("1 July 1984");

    let age = today.getFullYear() - bday.getFullYear();

    let month = today.getMonth() - bday.getMonth();
    if (month < 0 || ((month === 0) && today.getDate() < bday.getDate())) {
        // No b-day yet, this year
        age--;
    }

    return age;
}

function About() {
    return (
        <TextSection>
            <MainText>
                <h1>About me</h1>
                <br/>
                <StyledContainer>
                    <p>Hi, my name is Romeo, and I'm a software developer born near <a href="https://www.google.com/maps/d/u/0/viewer?ie=UTF8&hl=it&msa=0&ll=46.06286390189817%2C11.146944484837856&spn=0.02025%2C0.058193&z=12&om=0&mid=1KXpKOoOTpXmqH9Hhr7aah7l2CkI">Trento, Italy</a> {calcAge()} years ago.</p>

                    <p>A special thanks to my friend <a href="https://www.instagram.com/silviasheroo/?hl=en">Silvia</a> for the logo image</p>
                </StyledContainer>
            </MainText>
        </TextSection>
    );
}

export default About;