import { useUser } from '@/hook/useUser/useUser';
import { Alert, Button, Card, message, Radio, Spin } from 'antd';
import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { SettingOutlined } from '@ant-design/icons';
import SettingItem from '@/component/SettingItem';
import { USER_CONFIG_OPTIONS } from './UserHomeData';

export default function UserHome() {
  const { isLoggedIn, logout, openInNewWindow, listDisplay, updateListDisplay, updateOpenInNewWindow } = useUser();
  const navigate = useNavigate();

  const [openInNewWindowState, setOpenInNewWindowState] = useState(openInNewWindow);
  const [listDisplayState, setListDisplayState] = useState(listDisplay);
  const [updating, setUpdating] = useState({
    openInNewWindow: false,
    listDisplay: false
  });

  // 跳转到登录页面
  const goToLogin = useCallback(() => {
    navigate('/user/login');
  }, [navigate]);

  // 登出
  const handleLogout = useCallback(() => {
    logout();
    message.success("已注销登录");
  })

  // 更新新窗口打开模式
  const handleUpdateOpenInNewWindow = useCallback(async (e) => {
    try {
      const value = e.target.value;
      setOpenInNewWindowState(value);
      setUpdating(prev => ({ ...prev, openInNewWindow: true }));
      await updateOpenInNewWindow(value);
      message.success("设置已更新");
    } catch (error) {
      message.error("更新新窗口打开模式失败，请稍后再试");
      setOpenInNewWindowState(openInNewWindow);
    } finally {
      setUpdating(prev => ({ ...prev, openInNewWindow: false }));
    }
  }, [updateOpenInNewWindow, openInNewWindow]);

  // 更新列表展示模式
  const handleUpdateListDisplay = useCallback(async (e) => {
    try {
      const value = e.target.value;
      setListDisplayState(value);
      setUpdating(prev => ({ ...prev, listDisplay: true }));
      await updateListDisplay(value);
      message.success("设置已更新");
    } catch (error) {
      message.error("更新列表展示模式失败，请稍后再试");
      setListDisplayState(listDisplay);
    } finally {
      setUpdating(prev => ({ ...prev, listDisplay: false }));
    }
  }, [updateListDisplay, listDisplay]);

  return (
    <Card
      title={
        <span>
          <SettingOutlined style={{ marginRight: "8px" }} />
          用户设置
        </span>
      }
      extra={<Button type="primary" size="small" onClick={!isLoggedIn ? goToLogin : handleLogout}>{!isLoggedIn ? "登录" : "登出"}</Button>}
      style={{ width: "800px" }}
    >
      {!isLoggedIn && (
        <Alert
          message="未登录，修改将保存在本地，登录后可保存至云端"
          type="warning"
          showIcon
          closable
        />
      )}
      
      <SettingItem
        title={USER_CONFIG_OPTIONS.WINDOW_OPTIONS.title}
        value={openInNewWindowState}
        onChange={handleUpdateOpenInNewWindow}
        options={USER_CONFIG_OPTIONS.WINDOW_OPTIONS.options}
        loading={updating.openInNewWindow}
      />
      
      <SettingItem
        title={USER_CONFIG_OPTIONS.DISPLAY_OPTIONS.title}
        value={listDisplayState}
        onChange={handleUpdateListDisplay}
        options={USER_CONFIG_OPTIONS.DISPLAY_OPTIONS.options}
        loading={updating.listDisplay}
      />
    </Card>
  );
}