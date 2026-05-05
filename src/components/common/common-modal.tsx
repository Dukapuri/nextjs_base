"use client";

import { Modal, type ModalProps } from "antd";
import type { ReactNode } from "react";

type CommonModalProps = ModalProps & {
  children: ReactNode;
};

export function CommonModal({ children, destroyOnHidden = true, centered = true, ...props }: CommonModalProps) {
  return (
    <Modal centered={centered} destroyOnHidden={destroyOnHidden} {...props}>
      {children}
    </Modal>
  );
}
