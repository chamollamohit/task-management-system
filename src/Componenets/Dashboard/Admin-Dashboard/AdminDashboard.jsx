import React, { useContext } from "react";
import { Header, CreateTask} from "../../index";
import { authContext } from "../../../Context/AuthContext";

function AdminDashboard({ data, user }) {
    const { userData: authData } = useContext(authContext);
    
    return (
        <div className="pt-30 bg-gray-200 h-full w-full">
            <Header user={user} data={data} />
            <div className="flex flex-row row gap-5 w-full">
                <CreateTask data={authData.employeData} />
                <div className="w-[62%] ">
                    {/* <AllTask data={data} /> */}
                    <div className="bg-gray-50 rounded p-5">
                        <h1 className="text-3xl text-center font-bold">
                            All Employees
                        </h1>
                        <div className="flex border-2 text-[17px] font-medium mb-2 mt-2 rounded py-4 justify-around flex-row">
                            <h1>Emplayee Name</h1>
                            <h1>New Task</h1>
                            <h1>Active Task</h1>
                            <h1>Completed Task</h1>
                            <h1>Failed Task</h1>
                        </div>
                        {authData.employeData.map((employe) => (
                            <div
                                key={employe.id}
                                className="flex border-1 mb-2 mt-2 py-1 rounded justify-around flex-row overflow-auto"
                            >
                                <h1 className="w-3">{employe.firstName}</h1>
                                <h1 className="w-3">
                                    {employe.taskCounts.newTask}
                                </h1>
                                <h1 className="w-3">
                                    {employe.taskCounts.active}
                                </h1>
                                <h1 className="w-3">
                                    {employe.taskCounts.completed}
                                </h1>
                                <h1 className="w-3">
                                    {employe.taskCounts.failed}
                                </h1>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AdminDashboard;
