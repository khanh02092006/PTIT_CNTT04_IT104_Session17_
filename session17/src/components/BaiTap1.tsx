import React, { useState } from 'react'

export default function BaiTap1() {
    const [name] = useState("đinh quốc khánh ")
    return (
        <div>
            <h1>bài 1</h1>
            <p> họ và tên:{name} </p>

        </div>
    )
}
