import React from "react";

function DashboardTile({ title, value, bgColor }) {
    // Combine static and dynamic classes for the tile container
    const tileClasses = `m-2 text-white rounded-md px-6 py-9 w-[45%] flex flex-col items-center justify-center ${bgColor}`;

    return (
        <div className={tileClasses}>
            <div className="text-3xl font-bold">{value}</div>
            <div className="text-xl">{title}</div>
        </div>
    );
}

export default DashboardTile;
