import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { activityLogs, customers, employees, inventory, menuItems, orders, reservations } from '../data/mock';
import type { ActivityLog, Customer, Employee, InventoryItem, MenuItem, Order, Reservation, Role, User } from '../types';

type Theme='light'|'dark'|'system';
type Entity={id:string};
const users:Record<string,{password:string;user:User}>={
  'admin@dineflow.app':{password:'demo123',user:{id:'u-admin',name:'Sathwik Akkenakunta',email:'admin@dineflow.app',role:'Admin',avatar:'SA'}},
  'manager@dineflow.app':{password:'demo123',user:{id:'u-manager',name:'Aarav Sharma',email:'manager@dineflow.app',role:'Manager',avatar:'AS'}},
  'staff@dineflow.app':{password:'demo123',user:{id:'u-staff',name:'Vikram Joshi',email:'staff@dineflow.app',role:'Staff',avatar:'VJ'}},
};
const update=<T extends Entity>(rows:T[],id:string,patch:Partial<T>)=>rows.map(row=>row.id===id?{...row,...patch}:row);
const remove=<T extends Entity>(rows:T[],id:string)=>rows.filter(row=>row.id!==id);

interface State{
  user:User|null;theme:Theme;orders:Order[];menu:MenuItem[];inventory:InventoryItem[];customers:Customer[];reservations:Reservation[];employees:Employee[];activity:ActivityLog[];
  login:(email:string,password:string)=>boolean;logout:()=>void;setTheme:(t:Theme)=>void;resetDemo:()=>void;log:(action:string,detail:string,type:ActivityLog['type'])=>void;
  addOrder:(v:Order)=>void;updateOrder:(id:string,p:Partial<Order>)=>void;deleteOrder:(id:string)=>void;
  addMenuItem:(v:MenuItem)=>void;updateMenuItem:(id:string,p:Partial<MenuItem>)=>void;deleteMenuItem:(id:string)=>void;
  addInventory:(v:InventoryItem)=>void;updateInventory:(id:string,p:Partial<InventoryItem>)=>void;deleteInventory:(id:string)=>void;
  addCustomer:(v:Customer)=>void;updateCustomer:(id:string,p:Partial<Customer>)=>void;deleteCustomer:(id:string)=>void;
  addReservation:(v:Reservation)=>void;updateReservation:(id:string,p:Partial<Reservation>)=>void;deleteReservation:(id:string)=>void;
  addEmployee:(v:Employee)=>void;updateEmployee:(id:string,p:Partial<Employee>)=>void;deleteEmployee:(id:string)=>void;
}

const initial={orders,menu:menuItems,inventory,customers,reservations,employees,activity:activityLogs};
export const useAppStore=create<State>()(persist((set,get)=>({
  user:null,theme:'system',...initial,
  login:(email,password)=>{const match=users[email.toLowerCase()];if(!match||match.password!==password)return false;set({user:match.user});return true},logout:()=>set({user:null}),setTheme:(theme)=>set({theme}),resetDemo:()=>set({...initial}),
  log:(action,detail,type)=>set(s=>({activity:[{id:crypto.randomUUID(),action,detail,actor:s.user?.name??'Demo user',time:'Just now',type},...s.activity].slice(0,30)})),
  addOrder:v=>{set(s=>({orders:[v,...s.orders]}));get().log('Order created',v.id,'order')},updateOrder:(id,p)=>{set(s=>({orders:update(s.orders,id,p)}));get().log('Order updated',id,'order')},deleteOrder:id=>set(s=>({orders:remove(s.orders,id)})),
  addMenuItem:v=>{set(s=>({menu:[v,...s.menu]}));get().log('Menu item added',v.name,'system')},updateMenuItem:(id,p)=>set(s=>({menu:update(s.menu,id,p)})),deleteMenuItem:id=>set(s=>({menu:remove(s.menu,id)})),
  addInventory:v=>{set(s=>({inventory:[v,...s.inventory]}));get().log('Inventory added',v.name,'inventory')},updateInventory:(id,p)=>set(s=>({inventory:update(s.inventory,id,p)})),deleteInventory:id=>set(s=>({inventory:remove(s.inventory,id)})),
  addCustomer:v=>{set(s=>({customers:[v,...s.customers]}));get().log('Customer added',v.name,'customer')},updateCustomer:(id,p)=>set(s=>({customers:update(s.customers,id,p)})),deleteCustomer:id=>set(s=>({customers:remove(s.customers,id)})),
  addReservation:v=>{set(s=>({reservations:[v,...s.reservations]}));get().log('Reservation created',v.guest,'customer')},updateReservation:(id,p)=>set(s=>({reservations:update(s.reservations,id,p)})),deleteReservation:id=>set(s=>({reservations:remove(s.reservations,id)})),
  addEmployee:v=>{set(s=>({employees:[v,...s.employees]}));get().log('Employee added',v.name,'staff')},updateEmployee:(id,p)=>set(s=>({employees:update(s.employees,id,p)})),deleteEmployee:id=>set(s=>({employees:remove(s.employees,id)})),
}),{name:'dineflow-store',version:2}));

export const demoUsers=Object.values(users).map(({user})=>({email:user.email,password:'demo123',role:user.role as Role}));
