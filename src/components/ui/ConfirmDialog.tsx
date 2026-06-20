import { AlertTriangle } from 'lucide-react';
import { Button } from './Button';
import { Modal } from './Modal';

export function ConfirmDialog({open,onClose,onConfirm,title='Delete record',description='This removes the record from the local demo data.'}:{open:boolean;onClose:()=>void;onConfirm:()=>void;title?:string;description?:string}){
  return <Modal open={open} onClose={onClose} title={title}><div className="flex gap-4"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-red-500/10 text-red-500"><AlertTriangle size={20}/></span><p className="text-sm leading-6 text-[var(--muted)]">{description}</p></div><div className="mt-7 flex justify-end gap-3"><Button variant="secondary" onClick={onClose}>Keep record</Button><Button variant="danger" onClick={onConfirm}>Delete</Button></div></Modal>
}
