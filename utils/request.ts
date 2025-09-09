import axios, { AxiosError, AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';

// 创建 axios 实例
const request: AxiosInstance = axios.create({
  baseURL: 'http://172.20.10.5:8001',
  timeout: 10000, // 10秒超时
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器
request.interceptors.request.use(
  (config: AxiosRequestConfig) => {
    // 在发送请求之前做些什么
    console.log('发送请求:', config);
    
    // 可以在这里添加 token 等认证信息
    // const token = getToken();
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    
    return config;
  },
  (error: AxiosError) => {
    // 对请求错误做些什么
    console.error('请求错误:', error);
    return Promise.reject(error);
  }
);

// 响应拦截器
request.interceptors.response.use(
  (response: AxiosResponse) => {
    // 对响应数据做点什么
    console.log('响应数据:', response);
    return response.data;
  },
  (error: AxiosError) => {
    // 对响应错误做点什么
    console.error('响应错误:', error);
    
    // 统一错误处理
    if (error.response) {
      // 服务器返回了错误状态码
      const { status, data } = error.response;
      console.error(`请求失败: ${status}`, data);
      
      switch (status) {
        case 401:
          console.error('未授权，请重新登录');
          // 可以在这里处理登录过期逻辑
          break;
        case 403:
          console.error('拒绝访问');
          break;
        case 404:
          console.error('请求的资源不存在');
          break;
        case 500:
          console.error('服务器内部错误');
          break;
        default:
          console.error('请求失败');
      }
    } else if (error.request) {
      // 请求已经发出，但没有收到响应
      console.error('网络错误，请检查网络连接');
    } else {
      // 其他错误
      console.error('请求配置错误:', error.message);
    }
    
    return Promise.reject(error);
  }
);

// 封装常用的请求方法
export const api = {
  // GET 请求
  get: <T = any>(url: string, config?: AxiosRequestConfig): Promise<T> => {
    return request.get(url, config);
  },

  // POST 请求
  post: <T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> => {
    return request.post(url, data, config);
  },

  // PUT 请求
  put: <T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> => {
    return request.put(url, data, config);
  },

  // DELETE 请求
  delete: <T = any>(url: string, config?: AxiosRequestConfig): Promise<T> => {
    return request.delete(url, config);
  },

  // PATCH 请求
  patch: <T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> => {
    return request.patch(url, data, config);
  },
};

// 导出 axios 实例，以便需要时直接使用
export default request;

// 使用示例：
// import { api } from './utils/request';
// 
// // GET 请求
// const getUser = async (id: string) => {
//   try {
//     const user = await api.get(`/users/${id}`);
//     return user;
//   } catch (error) {
//     console.error('获取用户失败:', error);
//   }
// };
//
// // POST 请求
// const createUser = async (userData: any) => {
//   try {
//     const newUser = await api.post('/users', userData);
//     return newUser;
//   } catch (error) {
//     console.error('创建用户失败:', error);
//   }
// };
