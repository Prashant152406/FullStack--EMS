import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DEPARTMENTS } from "../assets/assets";
import { Loader2Icon } from "lucide-react";

const EmployeeForm = ({ intialData, onSuccess, onCancel }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const isEditMode = !!intialData; // string to boolean data
  const handleSubmit = async (e) => {
    e.preventDefault();
  };
  return (
    <form
      onSubmit={handleSubmit}
      className="sapce-y-6 max-w-3xl animate-fade-in"
    >
      {/* Personal Info */}
      <div className="card p-5 sm:p-6">
        <h3 className="font-medium mb-6 pd-4 border-b border-sate-100">
          Personal Information
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm text-slate-700">
          <div>
            <label className="block mb-2">First Name</label>
            <input
              name="firstName"
              required
              defaultValue={intialData?.firstName}
            ></input>
          </div>
          <div>
            <label className="block mb-2">Last Name</label>
            <input
              name="lastName"
              required
              defaultValue={intialData?.lastName}
            ></input>
          </div>
          <div>
            <label className="block mb-2">Phone Number</label>
            <input
              name="phone"
              required
              defaultValue={intialData?.phone}
            ></input>
          </div>
          <div>
            <label className="block mb-2">Join Date</label>
            <input
              name="joinDate"
              type="date"
              required
              defaultValue={intialData?.joinDate ? new Date(intialData.joinDate).toISOString().split("T")[0] : ""}
            ></input>
          </div>
          <div className="sm:col-span-2">
            <label className="block mb-2">Bio (Optional)</label>
            <textarea
              name="bio"
              defaultValue={intialData?.bio}
              rows={3} className="resize-none" placeholder="Brief decription..."
            ></textarea>
          </div>  
        </div>
      </div>
      {/* EMployee Details */}
      <div className="card p-5 sm:p-6">
        <h3 className="text-base font-medium text-slate-900 mb-6 pb-4 border-b border-slate-100">Employee Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm text-slate-700"> 
          <div>
            <label className="block mb-2">Department</label>
            <select name="department" defaultValue={intialData?.department || ""}>
              <option value="">Select Department</option>
              {DEPARTMENTS.map((deptName)=>(
                <option key={deptName} value={deptName}>{deptName}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block mb-2">Postion</label>
            <input
              name="position"
              required
              defaultValue={intialData?.position}
            ></input>
          </div>
          <div>
            <label className="block mb-2">Basic Salary</label>
            <input
              name="basicSalary"
              type="number"
              required
              min="0" step="0.01"
              defaultValue={intialData?.basicSalary || 0}
            ></input>
          </div>
          <div>
            <label className="block mb-2">Allowances</label>
            <input
              name="allowances"
              type="number"
              required
              min="0" step="0.01" 
              defaultValue={intialData?.allowances || 0}
            ></input>
          </div>
          <div>
            <label className="block mb-2">Deductions</label>
            <input
              name="deductions"
              type="number"
              required
              min="0" step="0.01" 
              defaultValue={intialData?.deductions || 0}
            ></input>
          </div>
          {isEditMode && (
            <div>
            <label className="block mb-2">Status</label>
            <select
              name="employmentStatus"
              required
              defaultValue={intialData?.employmentStatus}
            >
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
            </select>
          </div>
          )}
        </div>
      </div>
      {/* Account setup */}
      <div className="card p-5 sm:p-6">
        <h3 className="text-base font-medium text-slate-900 mb-6 pd-4 border-b border-sate-100">
          Account Setup
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm text-slate-700">
          <div className="sm:col-span-2">
            <label className="block mb-2">Work Email</label>
            <input
              name="email"
              type="email"
              required
              defaultValue={intialData?.email}
            ></input>
          </div>
          {!isEditMode && (
            <div>
            <label className="block mb-2">Temporary Password</label>
            <input
              name="password"
              type="password"
              required
            ></input>
          </div>
          )}
          {isEditMode && (
            <div>
            <label className="block mb-2">Change Password (Optional)</label>
            <input
              name="password"
              type="password"
              required
              placeholder="Leave blank to keep current"
            ></input>
          </div>
          )}
          <div>
            <label className="block mb-2">System Role</label>
            <select
              name="role"
              defaultValue={intialData?.user?.role ||"EMPLOYEE"}
            >
              <option value="EMPLOYEE">Employee</option>
              <option value="ADMIN">Admin</option>
            </select>
          </div>
        </div>
      </div>
      {/* Buttons */}
      <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-2">
        <button type="button" className="btn-secondary" onClick={()=>(
          onCancel ? onCancel() : navigate(-1)
        )}> Cancel</button>
        <button type="submit" disabled={loading} className="btn-primary flex items-center justify-center">
          {loading && <Loader2Icon className="w-4 h-4 mr-2 animate-spin"/>}
          {isEditMode ? "Update Employee" : "Create Employee"}
        </button>
      </div>

    </form>
  );
};

export default EmployeeForm;
