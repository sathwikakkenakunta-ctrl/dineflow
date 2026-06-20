export type Role='Admin'|'Manager'|'Staff';
export type Status='Pending'|'Preparing'|'Ready'|'Completed'|'Cancelled'|'Active'|'Low stock'|'Confirmed';
export interface User{ id:string;name:string;email:string;role:Role;avatar:string }
export interface Order{ id:string;customer:string;items:number;total:number;status:Status;payment:'Paid'|'Pending';type:'Dine in'|'Takeaway'|'Delivery';createdAt:string }
export interface MenuItem{ id:string;name:string;category:string;price:number;available:boolean;stock:number;featured:boolean }
export interface InventoryItem{ id:string;name:string;quantity:number;unit:string;supplier:string;expiry:string;status:Status }
export interface Customer{ id:string;name:string;email:string;phone:string;visits:number;spent:number;points:number }
export interface Reservation{ id:string;guest:string;phone:string;guests:number;date:string;time:string;table:string;status:Status }
export interface Employee{ id:string;name:string;role:string;phone:string;shift:string;attendance:string;status:Status }
export interface ActivityLog{ id:string;action:string;detail:string;actor:string;time:string;type:'order'|'inventory'|'customer'|'staff'|'system' }
