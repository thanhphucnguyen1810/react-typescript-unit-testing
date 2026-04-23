import { Button } from "./Button";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

describe('<Button />', () => {
  it('Should render button and click to button: ', async () => {
    // Tạo một user instance
    const user = userEvent.setup()
    // Tạo mock function onClick bằng Jest
    const onclick = jest.fn()
    // Mount component <Button /> vào DOM ảo trong môi trường test
    render(<Button content="Click Me" onClick={onclick}/>)

    // Dùng object screen để truy vấn DOM global tìm cái button
    // getByRole tìm button với role='button' và name=/click me/i  (regular expression (case-insensitive))
    // name chính là nội dung hiển thị trong button
    const button = screen.getByRole('button', { name: /click me/i })

    // Mô phỏng một click của người dùng vào button
    await user.click(button)

    //Kiểm tra button vẫn đang nằm trong document (ko bị unmount)
    expect(button).toBeInTheDocument()

    // Kiểm tra mock onclick đã được gọi đúng 1 lần duy nhất
    expect(onclick).toHaveBeenCalledTimes(1)

  })
})
