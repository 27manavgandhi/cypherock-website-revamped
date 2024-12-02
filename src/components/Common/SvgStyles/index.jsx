import React from 'react';
import { svgGradients } from '../../../utils/constants';

export default function SvgStyles() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={0} height={0}>
      <defs>
        <linearGradient id={svgGradients.gold}>
          <stop stopColor="#E9B873" />
          <stop offset="0.369792" stopColor="#FEDD8F" />
          <stop offset="1" stopColor="#B78D51" />
        </linearGradient>

        <linearGradient id={svgGradients.silver}>
          <stop stopColor="#A2ADB3" />
          <stop offset="0.348958" stopColor="#F3F1F2" />
          <stop offset="0.65625" stopColor="#BCC3C9" />
          <stop offset="1" stopColor="#DCDFE4" />
        </linearGradient>
      </defs>
    </svg>
  );
}
