import { Form, Input, Modal } from "antd";
import { useEffect } from "react";

export interface LinkFormValues {
  url: string;
  text: string;
}

export interface LinkFormModalProps {
  open: boolean;
  initialUrl: string;
  initialText: string;
  onCancel: () => void;
  onSubmit: (values: LinkFormValues) => void;
}

/**
 * 渲染项目内统一的链接创建表单弹窗。
 *
 * @param props 弹窗开关、初始值与提交回调。
 * @returns 链接表单弹窗节点。
 */
export const LinkFormModal = ({
  open,
  initialUrl,
  initialText,
  onCancel,
  onSubmit,
}: LinkFormModalProps) => {
  const [form] = Form.useForm<LinkFormValues>();

  useEffect(() => {
    if (!open) {
      return;
    }

    form.setFieldsValue({
      url: initialUrl,
      text: initialText,
    });
  }, [form, initialText, initialUrl, open]);

  return (
    <Modal
      open={open}
      title="Create link"
      okText="Apply"
      cancelText="Cancel"
      getContainer={false}
      destroyOnHidden={false}
      onCancel={() => {
        form.resetFields();
        onCancel();
      }}
      onOk={() => form.submit()}
    >
      <Form<LinkFormValues>
        form={form}
        layout="vertical"
        preserve={false}
        onFinish={onSubmit}
      >
        <Form.Item
          label="URL"
          name="url"
          rules={[{ required: true, message: "Please enter a link URL." }]}
        >
          <Input autoFocus placeholder="https://example.com" />
        </Form.Item>
        <Form.Item
          label="Text"
          name="text"
          rules={[{ required: true, message: "Please enter link text." }]}
        >
          <Input placeholder="Link text" />
        </Form.Item>
      </Form>
    </Modal>
  );
};
