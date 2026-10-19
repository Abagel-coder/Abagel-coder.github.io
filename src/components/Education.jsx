import React from 'react'
import education from '../data/education'
import TimelineNode from './TimelineNode'

export default function Education(){
  return (
    <div className="timeline">
      {education.map((item, idx)=> (
        <TimelineNode key={item.id} item={item} index={idx} />
      ))}
    </div>
  )
}
