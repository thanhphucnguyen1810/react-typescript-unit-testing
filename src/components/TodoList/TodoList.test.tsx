import { render, screen } from "@testing-library/react";
import { TodoList } from "./TodoList";
/**
 * Việc tồn tại Uncovered là bình thường, vì có nhiều code ko cần phải test
 * quan trọng các chức năng chính, logic nghiệp vụ
 * Thực tế đa số các dự án đặt target 70-90%, covered
 */


const mockTodos = [
  {
    id: 1,
    todo: 'thanh phuc nguyen',
    completed: true,
    userId:1
  },
  {
    id: 2,
    todo: 'thanh phuc nguyen kakaka',
    completed: false,
    userId:2
  }
]

describe('<TodoList />', () => {

  it('Fetch and display todo list: ', async () => {
    // globalThis: biến toàn cục từ chuẩn ES2020, chạy trên mọi môi trường, browser, node.js, web worker,...
    // jest.spyOn: tạo 1 mock function cho object: ở đây là globalThis.fetch
    // mockResolvedValueOnce(): lần gọi fetch tiếp theo sẽ trả về Promise.resolve với object bên dưới
    jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      json: async () => ({ todos: mockTodos })
    } as any)

    render(<TodoList />)

    // getByText chạy đồng bộ, chạy khi chúng ta chắc element đã có sẵn trong DOM
    // kiểm tra chữ loading phải có trên màn hình
    expect(screen.getByText(/loading/i)).toBeInTheDocument()


    // findByText: chạy bất đồng bộ (async) trả về Promise, chờ cho tới khi element xuất hiện trong DOM
    // thường dùng khi element sẽ xuất hiện sau khi gọi API, setTimeout,...
    // Kiểm tra tất cả các todo của mock được hiển thị trong màn hình
    for (const t of mockTodos) {
      expect(await screen.findByText(t.todo)).toBeInTheDocument()
    }

  })

  it('Should display no result when fetch error: ', async () => {
    jest.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('Network error'))
    render(<TodoList />)

    //Kiểm tra chữ loading phải có trong màn hình
    expect(screen.getByText(/loading/i)).toBeInTheDocument()

    // Sau khi fetch lỗi xong, chữ No Result sẽ xuất hiện trong màn hình
    expect(await screen.findByText(/no result/i)).toBeInTheDocument()
  })

})

