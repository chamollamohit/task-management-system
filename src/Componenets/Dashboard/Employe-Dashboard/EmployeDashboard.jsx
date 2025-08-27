import React from "react";
import { Header, DashboardTile, TaskList } from "../../index";

function EmployeDashboard({ data,user }) {
    return (
        <div className="pt-30 bg-gray-50 h-screen">
            <Header user={user} data={data} />
            <div className="flex flex-row">
                <DashboardTile
                    title={"Active Tasks"}
                    value={data.taskCounts.active}
                    bgColor={"bg-amber-400"}
                />
                <DashboardTile
                    title={"Completed Tasks"}
                    value={data.taskCounts.completed}
                    bgColor={"bg-green-400"}
                />
                <DashboardTile
                    title={"Falied Tasks"}
                    value={data.taskCounts.failed}
                    bgColor={"bg-red-400"}
                />
                <DashboardTile
                    title={"New Tasks"}
                    value={data.taskCounts.newTask}
                    bgColor={"bg-blue-400"}
                />
            </div>
            <TaskList data={data.tasks} />
        </div>
    );
}

export default EmployeDashboard;
