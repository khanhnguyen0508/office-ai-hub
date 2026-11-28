import { UseCase } from '@/types';

export const USE_CASES: UseCase[] = [
  {
    id: 'uc-1',
    slug: 'viet-ham-excel-tra-cuu-da-dieu-kien',
    title: 'Tạo Hàm Excel / Google Sheets Tra Cứu Đa Điều Kiện & Bắt Lỗi Tự Động',
    categoryId: 'cat-1',
    categorySlug: 'ke-toan-tai-chinh',
    summary: 'Biến yêu cầu tra cứu số liệu phức tạp giữa nhiều cột dữ liệu thành công thức Excel (XLOOKUP / INDEX-MATCH / FILTER) chính xác 100% kèm bẫy lỗi.',
    targetTool: 'ChatGPT',
    difficulty: 'Cơ bản',
    estimatedTime: '3 phút',
    tags: ['Excel', 'Google Sheets', 'XLOOKUP', 'Hàm tính', 'Dọn dẹp số liệu'],
    benefits: [
      'Không cần nhớ cú pháp lằng nhằng của INDEX, MATCH hay SUMIFS',
      'Tự động bổ sung hàm IFERROR để bảng tính không bị hiện #N/A xấu xí',
      'Có lời giải thích từng thành phần trong công thức để bạn hiểu bản chất'
    ],
    workflow: [
      {
        stepNumber: 1,
        title: 'Xác định cấu trúc bảng tính của bạn',
        description: 'Xem các cột chứa dữ liệu đầu vào (ví dụ: Cột A là Mã nhân viên, Cột B là Tháng, Cột C là Doanh số).',
        details: [
          'Ghi nhớ tên Sheet (nếu tra cứu chéo sheet).',
          'Xác định rõ bạn muốn lấy giá trị ở cột nào ra.'
        ],
        proTip: 'Đừng copy cả file Excel, chỉ cần chụp hoặc mô tả tên 2-3 cột là AI hiểu ngay.'
      },
      {
        stepNumber: 2,
        title: 'Điền form tùy biến bên dưới và Copy Prompt',
        description: 'Tùy biến phiên bản Excel (365/2021 hay 2016 cũ) để AI chọn hàm phù hợp (XLOOKUP hay INDEX-MATCH).',
        proTip: 'Nếu dùng Excel 2016 trở xuống, hãy chọn phiên bản cũ để tránh lỗi không hỗ trợ XLOOKUP.'
      },
      {
        stepNumber: 3,
        title: 'Dán vào AI và copy công thức vào Excel',
        description: 'Dán công thức vào ô tính cần hiển thị kết quả và nhấn Enter.',
        proTip: 'Nếu công thức trả về kết quả rỗng, kiểm tra xem định dạng Mã (Text hay Số) giữa 2 bảng có khớp nhau không.'
      }
    ],
    promptTemplate: {
      templateText: `Bạn là một chuyên gia Excel & Google Sheets cao cấp. Tôi đang cần tạo một công thức để giải quyết bài toán sau:

- Phần mềm tôi đang dùng: {software} (phiên bản: {version})
- Vấn đề cần tính/tra cứu: Tôi cần tìm giá trị tại cột "{result_column}" dựa trên điều kiện: {conditions}
- Vị trí bảng dữ liệu nguồn: Từ ô {data_range}
- Nếu không tìm thấy kết quả hoặc bị lỗi: {error_handling}

Yêu cầu định dạng phản hồi:
1. Đưa ra chính xác công thức hoàn chỉnh (đặt trong ô code block để tôi tiện copy 1-click).
2. Giải thích ngắn gọn từng đối số trong công thức bằng tiếng Việt dễ hiểu.
3. Hướng dẫn cách kéo công thức xuống các dòng dưới mà không bị nhảy vùng dữ liệu (cố định dấu $).`,
      variables: [
        {
          id: 'software',
          label: 'Phần mềm sử dụng',
          type: 'select',
          defaultValue: 'Microsoft Excel',
          options: [
            { label: 'Microsoft Excel', value: 'Microsoft Excel' },
            { label: 'Google Sheets', value: 'Google Sheets' }
          ]
        },
        {
          id: 'version',
          label: 'Phiên bản ứng dụng',
          type: 'select',
          defaultValue: 'Excel 365 / 2021 (Hỗ trợ XLOOKUP/FILTER)',
          options: [
            { label: 'Excel 365 / 2021 (Hỗ trợ XLOOKUP/FILTER)', value: 'Excel 365 / 2021' },
            { label: 'Excel 2016 / 2019 (Dùng INDEX/MATCH/SUMIFS)', value: 'Excel 2016/2019' },
            { label: 'Google Sheets (Mới nhất)', value: 'Google Sheets Cloud' }
          ]
        },
        {
          id: 'result_column',
          label: 'Tên cột muốn lấy kết quả',
          type: 'text',
          defaultValue: 'Cột D (Đơn giá thực tế)',
          placeholder: 'Ví dụ: Cột D (Đơn giá) hoặc Cột Lương'
        },
        {
          id: 'conditions',
          label: 'Các điều kiện tra cứu',
          type: 'textarea',
          defaultValue: 'Mã sản phẩm ở Cột A khớp với ô F2 VÀ Tháng ở Cột B khớp với ô G2',
          placeholder: 'Mô tả điều kiện cần thỏa mãn...'
        },
        {
          id: 'data_range',
          label: 'Vùng bảng dữ liệu nguồn',
          type: 'text',
          defaultValue: 'Sheet1!A2:E500',
          placeholder: 'Ví dụ: A2:E200 hoặc Sheet2!A:F'
        },
        {
          id: 'error_handling',
          label: 'Cách xử lý khi không thấy',
          type: 'select',
          defaultValue: 'Trả về chữ "Không tìm thấy" thay vì lỗi #N/A',
          options: [
            { label: 'Trả về chữ "Không tìm thấy"', value: 'Trả về chữ "Không tìm thấy" thay vì lỗi #N/A' },
            { label: 'Trả về số 0', value: 'Trả về số 0' },
            { label: 'Để ô trống ""', value: 'Để ô trống ""' }
          ]
        }
      ],
      sampleOutput: `=IFERROR(XLOOKUP(1, (Sheet1!$A$2:$A$500=F2)*(Sheet1!$B$2:$B$500=G2), Sheet1!$D$2:$D$500), "Không tìm thấy")`
    },
    beforeAfter: {
      context: 'Tra cứu giá bán theo Mã hàng & Khu vực',
      before: 'Phải ngồi lọc filter thủ công bằng tay từng dòng mất 45 phút, rất dễ nhìn nhầm dòng của mã khác.',
      after: '1 công thức XLOOKUP tự động trả về giá chuẩn xác trong 0.1 giây, kéo xuống 1,000 dòng trong tích tắc.'
    },
    commonMistakes: [
      'Quên khóa vùng dữ liệu bằng phím F4 (dấu $) khiến khi kéo xuống công thức bị lệch hàng.',
      'Định dạng số bị lưu dưới dạng text (có dấu nháy đơn đầu dòng).'
    ],
    copyCount: 1420,
    likesCount: 528,
    isFeatured: true
  },
  {
    id: 'uc-2',
    slug: 'soan-email-nhac-cong-no-doi-tac-kheo-leo',
    title: 'Soạn Thư Nhắc Công Nợ Khách Hàng: Lịch Sự Nhưng Đanh Thép, Giữ Mối Quan Hệ',
    categoryId: 'cat-4',
    categorySlug: 'kinh-doanh-ban-hang',
    summary: 'Kịch bản email nhắc thanh toán theo từng cấp độ (quá hạn 5 ngày, 15 ngày, 30 ngày) chuẩn phong thái doanh nghiệp, vừa thu hồi được tiền vừa không làm mất lòng khách.',
    targetTool: 'Claude',
    difficulty: 'Cơ bản',
    estimatedTime: '2 phút',
    tags: ['Email', 'Công nợ', 'Đàm phán', 'Kế toán', 'Sales'],
    benefits: [
      'Tránh cảm giác đòi nợ gay gắt làm rạn nứt quan hệ hợp tác',
      'Đầy đủ thông tin số hóa đơn, số tiền, ngày đến hạn và số tài khoản',
      'Có sẵn đề xuất phương án chia nhỏ thanh toán nếu đối tác gặp khó khăn dòng tiền'
    ],
    workflow: [
      {
        stepNumber: 1,
        title: 'Thu thập thông tin hóa đơn',
        description: 'Chuẩn bị số hợp đồng/hóa đơn, ngày đến hạn ban đầu và số tiền chính xác.',
        proTip: 'Nên đính kèm lại bản scan hóa đơn hoặc biên bản nghiệm thu khi gửi email.'
      },
      {
        stepNumber: 2,
        title: 'Chọn cấp độ nhắc nhở phù hợp',
        description: 'Tùy mức độ quá hạn (nhẹ nhàng nhắc nhở hay cảnh báo dừng cung cấp dịch vụ).',
        proTip: 'Nếu mới quá hạn dưới 7 ngày, hãy bắt đầu bằng giả định "có thể kế toán bên anh/chị bận nên sót mail".'
      },
      {
        stepNumber: 3,
        title: 'Tùy biến và gửi đi',
        description: 'Điền thông tin vào form bên dưới, sao chép bản email và gửi từ hộp thư công ty.',
        proTip: 'Tiêu đề email nên có tiền tố [Nhắc nhở] hoặc [Khẩn] kèm số hóa đơn.'
      }
    ],
    promptTemplate: {
      templateText: `Bạn là Giám đốc Tài chính & Quan hệ khách hàng B2B chuyên nghiệp. Hãy soạn giúp tôi một bức email nhắc thanh toán công nợ:

- Tên công ty/Đối tác nhận email: {client_name}
- Người nhận trực tiếp: {contact_person} ({position})
- Số hóa đơn / Hợp đồng: {invoice_ref}
- Số tiền quá hạn: {amount}
- Thời gian quá hạn: {overdue_days}
- Cấp độ giọng điệu: {tone_level}
- Thông tin thanh toán: {payment_info}
- Biện pháp tiếp theo nếu không nhận được phản hồi: {next_action}

Yêu cầu:
- Viết 02 phương án tiêu đề email (Subject Line) rõ ràng, chuyên nghiệp, tỷ lệ mở cao.
- Nội dung thư mạch lạc, nêu bật sự tôn trọng quan hệ đối tác nhưng kiên quyết về kỳ hạn dòng tiền.
- Bố cục gồm 3 đoạn rõ ràng: (1) Nhắc thông tin, (2) Đề xuất hạn chót thanh toán, (3) Lời kết hỗ trợ.`,
      variables: [
        {
          id: 'client_name',
          label: 'Tên đối tác / Công ty khách hàng',
          type: 'text',
          defaultValue: 'Công ty Cổ phần Công nghệ An Phú',
          placeholder: 'Ví dụ: Công ty TNHH XYZ'
        },
        {
          id: 'contact_person',
          label: 'Tên người nhận & Chức danh',
          type: 'text',
          defaultValue: 'Anh Minh - Trưởng phòng Kế toán',
          placeholder: 'Ví dụ: Chị Lan - Kế toán trưởng'
        },
        {
          id: 'invoice_ref',
          label: 'Số hóa đơn / Hợp đồng',
          type: 'text',
          defaultValue: 'HĐ số 24/2026/HĐKT - Hóa đơn VAT số 000189',
          placeholder: 'Số hóa đơn hoặc mã hợp đồng'
        },
        {
          id: 'amount',
          label: 'Số tiền cần thanh toán',
          type: 'text',
          defaultValue: '48.500.000 VNĐ (Bốn mươi tám triệu năm trăm nghìn đồng)',
          placeholder: 'Số tiền bằng số và chữ'
        },
        {
          id: 'overdue_days',
          label: 'Tình trạng quá hạn',
          type: 'select',
          defaultValue: 'Quá hạn 15 ngày (Đã nhắc lần 2)',
          options: [
            { label: 'Sắp đến hạn (Nhắc trước 3 ngày)', value: 'Sắp đến hạn trong 3 ngày tới' },
            { label: 'Quá hạn nhẹ (3 - 7 ngày - Lần 1)', value: 'Quá hạn 5 ngày (Nhắc nhở nhẹ nhàng lần đầu)' },
            { label: 'Quá hạn vừa (15 ngày - Lần 2)', value: 'Quá hạn 15 ngày (Đã nhắc lần 2)' },
            { label: 'Quá hạn nghiêm trọng (Trên 30 ngày - Lần cuối)', value: 'Quá hạn 35 ngày (Thông báo tạm ngừng dịch vụ)' }
          ]
        },
        {
          id: 'tone_level',
          label: 'Giọng điệu mong muốn',
          type: 'select',
          defaultValue: 'Lịch sự, tôn trọng nhưng rõ ràng và kiên quyết',
          options: [
            { label: 'Thân thiện, nhắc nhở tế nhị', value: 'Thân thiện, lịch thiệp, ngầm hiểu có thể do sót mail' },
            { label: 'Chuyên nghiệp, kiên quyết', value: 'Lịch sự, tôn trọng nhưng rõ ràng và kiên quyết' },
            { label: 'Nghiêm túc, cảnh báo pháp lý/hợp đồng', value: 'Nghiêm túc, trích dẫn điều khoản phạt vi phạm theo hợp đồng' }
          ]
        },
        {
          id: 'payment_info',
          label: 'Số tài khoản nhận tiền',
          type: 'text',
          defaultValue: 'STK: 19038291039 tại Techcombank - CTCP Giải Pháp Việt',
          placeholder: 'Thông tin STK, ngân hàng, chủ TK'
        },
        {
          id: 'next_action',
          label: 'Hạn chót & Hành động tiếp theo',
          type: 'text',
          defaultValue: 'Hạn chót 17h00 ngày thứ Sáu tuần này trước khi hệ thống tạm ngừng kích hoạt tài khoản',
          placeholder: 'Hạn chót thanh toán'
        }
      ],
      sampleOutput: `Tiêu đề: [Nhắc nhở thanh toán] Hóa đơn số 000189 - Hợp đồng 24/2026/HĐKT - Đối tác An Phú...`
    },
    beforeAfter: {
      context: 'Đòi nợ đối tác quá hạn 15 ngày',
      before: '"Anh ơi tiền bên em sao mãi chưa chuyển thế ạ? Sếp em giục quá trời rồi anh chuyển gấp đi!" -> Khách khó chịu, xem nhẹ, tiếp tục ngâm tiền.',
      after: 'Bức email trang trọng, dẫn chiếu đúng điều khoản hợp đồng kèm hạn chót 17h thứ Sáu -> Kế toán trưởng đối tác duyệt lệnh chuyển ngay trong ngày.'
    },
    commonMistakes: [
      'Dùng từ ngữ trách móc cá nhân thay vì tập trung vào quy trình thủ tục kế toán.',
      'Quên gửi kèm thông tin tài khoản và chứng từ làm khách phải email qua lại hỏi lại số tài khoản.'
    ],
    copyCount: 980,
    likesCount: 412,
    isFeatured: true
  },
  {
    id: 'uc-3',
    slug: 'bien-bien-ban-hop-thanh-action-plan',
    title: 'Biến Biên Bản Họp / Ghi Chú Rối Rắm Thành Bảng Action Plan Chi Tiết',
    categoryId: 'cat-5',
    categorySlug: 'hanh-chinh-van-phong',
    summary: 'Chuyển hóa đoạn ghi chú họp lộn xộn hoặc bản ghi âm thành bảng phân công nhiệm vụ: Ai làm gì (PIC), Kết quả đầu ra (Deliverable) và Deadline chính xác.',
    targetTool: 'Gemini',
    difficulty: 'Cơ bản',
    estimatedTime: '2 phút',
    tags: ['Biên bản họp', 'Meeting Notes', 'Action Plan', 'Quản trị', 'Tự động hóa'],
    benefits: [
      'Không ai trong team có thể đổ lỗi "tôi không nhớ buổi họp thống nhất thế nào"',
      'Chỉ mất 60 giây để gửi email recap cuộc họp cho toàn công ty và ban giám đốc',
      'Phát hiện ngay những đầu việc quan trọng bị bỏ quên người phụ trách'
    ],
    workflow: [
      {
        stepNumber: 1,
        title: 'Thu thập ghi chú thô',
        description: 'Paste toàn bộ đoạn text bạn vừa gõ vội trong buổi họp (không cần sắp xếp đẹp).',
        proTip: 'Càng ghi rõ tên người nói và các con số, bảng Action Plan càng chuẩn xác.'
      },
      {
        stepNumber: 2,
        title: 'Chọn định dạng xuất ra',
        description: 'Tùy chọn hiển thị dạng bảng Markdown (tiện copy vào Notion/Excel) hoặc Email tóm tắt.',
        proTip: 'Định dạng Bảng Markdown có thể dán trực tiếp vào Google Sheets / Excel cực đẹp.'
      },
      {
        stepNumber: 3,
        title: 'Kiểm tra và gửi cho team',
        description: 'Rà soát lại deadline và gửi cho các bên liên quan ngay sau buổi họp.',
        proTip: 'Gửi trong vòng 2 tiếng sau cuộc họp sẽ tạo ấn tượng chuyên nghiệp vượt bậc.'
      }
    ],
    promptTemplate: {
      templateText: `Bạn là Thư ký điều hành chuyên nghiệp của Ban Tổng Giám đốc. Dưới đây là nội dung ghi chú thô của cuộc họp vừa diễn ra:

--- BẮT ĐẦU NỘI DUNG GHI CHÚ HỌP ---
{meeting_raw_notes}
--- KẾT THÚC NỘI DUNG GHI CHÚ HỌP ---

Thông tin cuộc họp:
- Tên cuộc họp: {meeting_title}
- Ngày họp: {meeting_date}
- Thành phần tham dự: {attendees}

Nhiệm vụ của bạn:
1. Tóm tắt 3-5 quyết định then chốt (Key Decisions) đã được chốt trong cuộc họp (dưới dạng gạch đầu dòng ngắn gọn).
2. Lập BẢNG KẾ HOẠCH HÀNH ĐỘNG (ACTION PLAN) dưới dạng Markdown Table với các cột:
   | STT | Đầu việc cụ thể (Task) | Người phụ trách (PIC) | Người phối hợp | Thời hạn hoàn thành (Deadline) | Tiêu chí nghiệm thu (Deliverable) | Mức độ ưu tiên (P1/P2/P3) |
3. Liệt kê các vấn đề còn bỏ ngỏ / chưa thống nhất cần xin ý kiến thêm.
4. Viết sẵn lời mở đầu và lời kết để tôi có thể copy nguyên văn gửi email cho cả nhóm.`,
      variables: [
        {
          id: 'meeting_title',
          label: 'Chủ đề / Tên cuộc họp',
          type: 'text',
          defaultValue: 'Họp triển khai kế hoạch kinh doanh & Marketing Quý 2/2026',
          placeholder: 'Ví dụ: Họp Sprint Review hoặc Họp Ban Điều Hành'
        },
        {
          id: 'meeting_date',
          label: 'Ngày diễn ra cuộc họp',
          type: 'text',
          defaultValue: 'Sáng thứ Hai, 28/11/2026',
          placeholder: 'Ví dụ: 28/11/2026'
        },
        {
          id: 'attendees',
          label: 'Thành phần tham gia',
          type: 'text',
          defaultValue: 'Anh Tuấn (CEO), Chị Linh (Marketing Lead), Anh Hoàng (Tech Lead), Em Nga (Thư ký)',
          placeholder: 'Danh sách người tham dự'
        },
        {
          id: 'meeting_raw_notes',
          label: 'Nội dung ghi chú thô buổi họp',
          type: 'textarea',
          defaultValue: `Anh Tuấn chốt ngân sách Q2 là 300 triệu, tập trung kênh TikTok và Workshop offline.
Chị Linh bảo tuần sau cần có kịch bản 10 video ngắn, phân công bạn My viết kịch bản trước thứ 5.
Anh Hoàng nói tính năng thanh toán online bị trễ do bên cổng thanh toán chưa cấp API, hẹn thứ 6 báo cáo lại.
Cần chốt địa điểm thuê phòng họp cho buổi ra mắt sản phẩm trước ngày 15 tới, giao Nga tìm 3 bên báo giá.`,
          placeholder: 'Dán toàn bộ ghi chú bạn gõ trong cuộc họp vào đây...'
        }
      ],
      sampleOutput: `### QUYẾT ĐỊNH THEN CHỐT:
1. Ngân sách tiếp thị Quý 2 được phê duyệt ở mức 300 triệu VNĐ...`
    },
    beforeAfter: {
      context: 'Tổng kết cuộc họp phân bổ ngân sách',
      before: 'Một trang giấy gạch xóa lung tung hoặc tin nhắn Zalo dài 50 dòng, hôm sau hỏi ai cũng bảo không nhớ.',
      after: 'Bảng Action Plan chuẩn chỉ phân định rõ người chịu trách nhiệm P1/P2/P3, deadline chính xác từng ngày.'
    },
    commonMistakes: [
      'Ghi đầu việc chung chung như "nghiên cứu thị trường" mà không ghi kết quả nghiệm thu cụ thể là tài liệu gì.',
      'Ghi người phụ trách là "Team Marketing" thay vì tên cá nhân cụ thể.'
    ],
    copyCount: 1850,
    likesCount: 689,
    isFeatured: true
  },
  {
    id: 'uc-4',
    slug: 'tao-dan-y-slide-thuyet-trinh-10-trang',
    title: 'Xây Dựng Khung Dàn Bài 10 Slide Thuyết Trình Ban Giám Đốc Thuyết Phục',
    categoryId: 'cat-5',
    categorySlug: 'hanh-chinh-van-phong',
    summary: 'Chuyển đổi ý tưởng dự án hoặc báo cáo kết quả thành cấu trúc thuyết trình chuẩn McKinsey (Bối cảnh -> Vấn đề -> Giải pháp -> Kế hoạch -> Ngân sách).',
    targetTool: 'ChatGPT',
    difficulty: 'Trung cấp',
    estimatedTime: '4 phút',
    tags: ['PowerPoint', 'Thuyết trình', 'Slide Deck', 'Pitching', 'Báo cáo'],
    benefits: [
      'Cấu trúc mạch lạc theo kim tự tháp Minto (Minto Pyramid Principle)',
      'Gợi ý sẵn nội dung tiêu đề, luận điểm chính và gợi ý loại biểu đồ/hình ảnh cho từng slide',
      'Tiết kiệm 80% thời gian ngồi nhìn màn hình trắng xóa không biết bắt đầu vẽ slide từ đâu'
    ],
    workflow: [
      {
        stepNumber: 1,
        title: 'Xác định mục tiêu buổi thuyết trình',
        description: 'Bạn muốn Sếp duyệt ngân sách, duyệt tuyển thêm người, hay chỉ báo cáo cập nhật tiến độ?',
        proTip: 'Mục tiêu càng rõ ràng thì kết bài (Slide Call to Action) càng thuyết phục.'
      },
      {
        stepNumber: 2,
        title: 'Điền form chi tiết đề bài',
        description: 'Nhập thông tin đề xuất và thời lượng dự kiến trình bày (ví dụ: 15 phút).',
        proTip: 'Luôn chuẩn bị tâm lý Ban Giám đốc chỉ có 10-15 phút để nghe phần chính.'
      },
      {
        stepNumber: 3,
        title: 'Ráp vào PowerPoint / Canva',
        description: 'Dùng dàn ý chi tiết từng slide để điền vào template slide có sẵn của công ty.',
        proTip: 'Áp dụng quy tắc: 1 slide chỉ truyền tải 1 thông điệp duy nhất.'
      }
    ],
    promptTemplate: {
      templateText: `Bạn là Chuyên gia tư vấn chiến lược cao cấp (Management Consultant). Tôi cần chuẩn bị một bộ Slide thuyết trình gồm khoảng {slide_count} slides để báo cáo cho: {audience}.

Thông tin dự án / báo cáo:
- Tên đề án: {project_name}
- Mục tiêu chính của buổi họp: {core_goal}
- Bối cảnh & Thực trạng hiện tại: {current_situation}
- Đề xuất chính & Ngân sách yêu cầu: {proposal_budget}
- Thời lượng trình bày: {duration}

Hãy thiết kế chi tiết từng Slide theo cấu trúc logic thuyết phục, với định dạng cho MỖI SLIDE gồm:
- Slide [Số]: [Tiêu đề hành động - Action Title (viết theo dạng câu khẳng định giá trị)]
- Mục tiêu slide: Cần khán giả nắm được gì sau khi nhìn slide này?
- Bố cục nội dung chính (Key Bullet Points, tối đa 3-4 ý)
- Gợi ý Visual/Biểu đồ: Nên dùng biểu đồ cột, sơ đồ quy trình hay hình ảnh gì để minh họa trực quan?
- Gợi ý câu nói mở đầu của người thuyết trình (Speaker Notes ngắn 1 câu).`,
      variables: [
        {
          id: 'slide_count',
          label: 'Số lượng Slide mong muốn',
          type: 'select',
          defaultValue: '10 Slides (Chuẩn 15 phút thuyết trình)',
          options: [
            { label: '5 Slides (Pitch ngắn 5 phút)', value: '5 Slides' },
            { label: '10 Slides (Chuẩn 15 phút thuyết trình)', value: '10 Slides' },
            { label: '15 Slides (Báo cáo chuyên sâu 30 phút)', value: '15 Slides' }
          ]
        },
        {
          id: 'audience',
          label: 'Đối tượng người nghe',
          type: 'text',
          defaultValue: 'Ban Tổng Giám đốc & Hội đồng Quản trị',
          placeholder: 'Ví dụ: Sếp trực tiếp, Khách hàng tiềm năng'
        },
        {
          id: 'project_name',
          label: 'Tên đề án / Báo cáo',
          type: 'text',
          defaultValue: 'Đề xuất ứng dụng AI tự động hóa chăm sóc khách hàng và vận hành nội bộ',
          placeholder: 'Tên dự án hoặc chiến dịch'
        },
        {
          id: 'core_goal',
          label: 'Mục tiêu cốt lõi cần đạt được',
          type: 'textarea',
          defaultValue: 'Thuyết phục Ban Giám đốc phê duyệt ngân sách thử nghiệm 150 triệu và thành lập đội ngũ Pilot trong 3 tháng.',
          placeholder: 'Mục tiêu cụ thể bạn muốn đạt được'
        },
        {
          id: 'current_situation',
          label: 'Thực trạng & Nỗi đau hiện tại',
          type: 'textarea',
          defaultValue: 'Nhân sự CSKH quá tải, thời gian phản hồi khách ban đêm chậm (trung bình 4 tiếng), tỷ lệ rớt đơn cao 25%.',
          placeholder: 'Thực trạng cần giải quyết'
        },
        {
          id: 'proposal_budget',
          label: 'Đề xuất giải pháp & Dự toán',
          type: 'text',
          defaultValue: 'Tích hợp AI chatbot đa kênh + đào tạo nhân sự, chi phí 150 triệu, ROI ước tính hòa vốn sau 4 tháng.',
          placeholder: 'Giải pháp và chi phí'
        },
        {
          id: 'duration',
          label: 'Thời lượng thuyết trình',
          type: 'text',
          defaultValue: '15 phút trình bày + 10 phút hỏi đáp (Q&A)',
          placeholder: 'Ví dụ: 15 phút'
        }
      ],
      sampleOutput: `Slide 1: Tiêu đề đề án & Tầm nhìn chuyển đổi số...`
    },
    beforeAfter: {
      context: 'Thuyết trình xin ngân sách thử nghiệm dự án mới',
      before: 'Chi chít chữ trên slide, nói vòng vo 20 phút Sếp vẫn hỏi "Tóm lại em cần bao nhiêu tiền và bao giờ có kết quả?".',
      after: '10 slides mạch lạc với action titles rõ ràng, Sếp gật đầu duyệt ngay ngân sách trong buổi họp.'
    },
    commonMistakes: [
      'Đặt tiêu đề slide chung chung như "Thực trạng", "Giải pháp" thay vì tiêu đề hành động có giá trị kết luận.',
      'Nhồi nhét quá 6 dòng chữ trên 1 slide làm người nghe mất tập trung.'
    ],
    copyCount: 1210,
    likesCount: 530,
    isFeatured: true
  },
  {
    id: 'uc-5',
    slug: 'soan-jd-tuyen-dung-va-cau-hoi-star',
    title: 'Soạn Bản Mô Tả Công Việc (JD) Thu Hút & Bộ Câu Hỏi Phỏng Vấn STAR',
    categoryId: 'cat-2',
    categorySlug: 'nhan-su-tuyen-dung',
    summary: 'Tạo JD chuyên nghiệp không sáo rỗng kèm bộ câu hỏi tình huống theo phương pháp STAR (Situation - Task - Action - Result) giúp đánh giá chuẩn xác năng lực ứng viên.',
    targetTool: 'Claude',
    difficulty: 'Cơ bản',
    estimatedTime: '3 phút',
    tags: ['Tuyển dụng', 'HR', 'JD', 'Phỏng vấn', 'Phương pháp STAR'],
    benefits: [
      'JD hấp dẫn, nêu rõ cơ hội phát triển và quyền lợi thay vì chỉ đòi hỏi',
      'Có sẵn thang điểm và dấu hiệu nhận biết ứng viên nói thật hay nói dối khi trả lời phỏng vấn',
      'Định hình chuẩn chân dung ứng viên (Candidate Persona) cho các phòng ban'
    ],
    workflow: [
      {
        stepNumber: 1,
        title: 'Nắm yêu cầu từ Trưởng bộ phận',
        description: 'Vị trí này vào công ty sẽ phải gánh vác 3 việc cụ thể nào nhất?',
        proTip: 'Đừng copy JD trên mạng, hãy tập trung vào bài toán thực tế vị trí đó cần giải quyết.'
      },
      {
        stepNumber: 2,
        title: 'Tùy biến form và lấy bộ câu hỏi',
        description: 'Điền mức lương, cấp bậc và văn hóa công ty vào form bên dưới.',
        proTip: 'Phương pháp STAR giúp loại bỏ các câu trả lời lý thuyết suông.'
      },
      {
        stepNumber: 3,
        title: 'Áp dụng vào buổi phỏng vấn',
        description: 'Dùng trực tiếp bộ câu hỏi để ghi chú và chấm điểm ứng viên.',
        proTip: 'Luôn hỏi sâu vào chữ A (Action - Cụ thể bạn đã làm gì, không phải team bạn làm gì).'
      }
    ],
    promptTemplate: {
      templateText: `Bạn là Chuyên gia Tuyển dụng & Phát triển nhân tài cấp cao (Talent Acquisition Specialist). Tôi cần tuyển dụng nhân sự cho vị trí sau:

- Vị trí tuyển dụng: {job_title}
- Phòng ban / Ngành nghề: {department}
- Cấp bậc: {level}
- Yêu cầu kinh nghiệm: {experience}
- Mức lương / Đãi ngộ: {salary_range}
- 3 nhiệm vụ quan trọng nhất cần hoàn thành trong 6 tháng đầu: {key_tasks}
- Văn hóa & Môi trường làm việc: {company_culture}

Hãy tạo giúp tôi:
PHẦN 1: BẢN MÔ TẢ CÔNG VIỆC (JOB DESCRIPTION - JD)
- Tiêu đề tuyển dụng thu hút ứng viên chất lượng cao.
- Giới thiệu công ty ngắn gọn truyền cảm hứng.
- Trách nhiệm chính (viết theo định hướng kết quả đạt được, không chỉ là danh sách việc lặt vặt).
- Yêu cầu ứng viên (phân biệt rõ: Bắt buộc phải có vs Điểm cộng ưu tiên).
- Quyền lợi & Phúc lợi hấp dẫn.

PHẦN 2: BỘ CÂU HỎI PHỎNG VẤN THEO MÔ HÌNH STAR
- 04 câu hỏi phỏng vấn theo phương pháp STAR tương ứng với 4 kỹ năng cốt lõi của vị trí này.
- Với mỗi câu hỏi, nêu rõ: (1) Mục đích câu hỏi, (2) Dấu hiệu câu trả lời xuất sắc (Green Flag), (3) Dấu hiệu câu trả lời kém/ngụy tạo (Red Flag).`,
      variables: [
        {
          id: 'job_title',
          label: 'Vị trí tuyển dụng',
          type: 'text',
          defaultValue: 'Chuyên viên Digital Marketing (Lead Generation)',
          placeholder: 'Ví dụ: Kế toán tổng hợp, Senior Backend Engineer'
        },
        {
          id: 'department',
          label: 'Phòng ban / Ngành',
          type: 'text',
          defaultValue: 'Phòng Marketing - Ngành Thương mại điện tử B2B',
          placeholder: 'Ví dụ: Phòng Tài chính - Kế toán'
        },
        {
          id: 'level',
          label: 'Cấp bậc',
          type: 'select',
          defaultValue: 'Chuyên viên (Middle - 2 đến 3 năm kinh nghiệm)',
          options: [
            { label: 'Thực tập sinh / Mới ra trường (Intern / Junior)', value: 'Junior / Intern' },
            { label: 'Chuyên viên (Middle - 2 đến 3 năm kinh nghiệm)', value: 'Middle' },
            { label: 'Chuyên viên cao cấp / Trưởng nhóm (Senior / Team Lead)', value: 'Senior / Lead' }
          ]
        },
        {
          id: 'salary_range',
          label: 'Mức lương dự kiến',
          type: 'text',
          defaultValue: '15.000.000 - 22.000.000 VNĐ + Thưởng KPI theo tháng',
          placeholder: 'Ví dụ: 15 - 20 triệu'
        },
        {
          id: 'key_tasks',
          label: '3 nhiệm vụ then chốt cần làm',
          type: 'textarea',
          defaultValue: 'Tối ưu chi phí quảng cáo Facebook/Google, sản xuất nội dung bài viết chuyển đổi cao, quản lý hệ thống email tự động.',
          placeholder: '3 bài toán ứng viên cần giải quyết'
        },
        {
          id: 'company_culture',
          label: 'Văn hóa công ty',
          type: 'text',
          defaultValue: 'Trẻ trung, thẳng thắn, đo lường bằng số liệu thực tế, khuyến khích thử nghiệm cái mới',
          placeholder: 'Văn hóa và phong cách làm việc'
        }
      ],
      sampleOutput: `## THÔNG BÁO TUYỂN DỤNG: CHUYÊN VIÊN DIGITAL MARKETING...`
    },
    beforeAfter: {
      context: 'Viết JD và phỏng vấn vị trí Marketing',
      before: 'Copy JD mẫu trên mạng với các gạch đầu dòng sáo rỗng "chăm chỉ, chịu khó" -> nhận về 100 CV không liên quan.',
      after: 'JD sắc nét thể hiện đúng văn hóa, bộ câu hỏi STAR giúp nhận diện ứng viên thực chiến chỉ sau 30 phút phỏng vấn.'
    },
    commonMistakes: [
      'Hỏi các câu hỏi đóng Có/Không khiến ứng viên trả lời theo khuôn mẫu.',
      'Đưa ra quá nhiều yêu cầu không thực tế so với mức ngân sách lương.'
    ],
    copyCount: 890,
    likesCount: 395,
    isFeatured: false
  },
  {
    id: 'uc-6',
    slug: 'viet-bai-linkedin-thought-leadership',
    title: 'Viết Bài LinkedIn Chuẩn Giọng Điệu Chuyên Gia & Thu Hút Tương Tác',
    categoryId: 'cat-3',
    categorySlug: 'marketing-truyen-thong',
    summary: 'Biến một trải nghiệm làm việc hoặc bài học thất bại thành bài viết LinkedIn có chiều sâu, mở đầu giữ chân người đọc (hook), bố cục thoáng mắt và kêu gọi thảo luận văn minh.',
    targetTool: 'ChatGPT',
    difficulty: 'Cơ bản',
    estimatedTime: '2 phút',
    tags: ['LinkedIn', 'Personal Branding', 'Content', 'Copywriting', 'Mạng xã hội'],
    benefits: [
      'Hook mở đầu cuốn hút, kích thích người đọc nhấn "Xem thêm" (See more)',
      'Không bị cảm giác tự phụ, khoe mẽ mà tập trung vào chia sẻ giá trị cho cộng đồng',
      'Được định dạng ngắt dòng chuẩn thị giác di động của người dùng LinkedIn'
    ],
    workflow: [
      {
        stepNumber: 1,
        title: 'Chọn 1 câu chuyện hoặc góc nhìn cá nhân',
        description: 'Một sai lầm bạn từng mắc phải và bài học rút ra, hoặc một mẹo nghề nghiệp hữu ích.',
        proTip: 'Bài viết có yếu tố "thừa nhận sai lầm và cách vượt qua" luôn đạt tương tác cao gấp 3 lần bài khoe thành tích.'
      },
      {
        stepNumber: 2,
        title: 'Tùy chỉnh thông điệp trong form',
        description: 'Điền bài học đắt giá nhất bạn muốn gửi gắm.',
        proTip: 'Chọn giọng điệu thẳng thắn, giản dị như đang chia sẻ với một người đồng nghiệp thân thiết.'
      },
      {
        stepNumber: 3,
        title: 'Đăng bài và phản hồi bình luận',
        description: 'Đăng vào khung giờ vàng (8h-9h sáng hoặc 11h30-12h30 trưa).',
        proTip: 'Trả lời tất cả các bình luận trong 1 giờ đầu tiên để thuật toán LinkedIn đẩy bài lên.'
      }
    ],
    promptTemplate: {
      templateText: `Bạn là Chuyên gia Ghostwriter hàng đầu cho các Nhà sáng lập và Lãnh đạo trên LinkedIn. Hãy viết giúp tôi một bài đăng LinkedIn chất lượng cao:

- Chủ đề bài viết: {topic}
- Câu chuyện / Bối cảnh thực tế: {story_context}
- Bài học đắt giá rút ra: {core_lesson}
- Đối tượng độc giả mục tiêu: {target_audience}
- Giọng điệu (Tone): {tone_style}

Quy chuẩn bài viết LinkedIn chuẩn Viral:
1. Câu Hook mở đầu (1-2 dòng đầu tiên): Cực kỳ kích thích sự tò mò, phá vỡ định kiến hoặc nêu ra một nghịch lý thực tế, khiến người đọc phải bấm nút "...xem thêm".
2. Bố cục thân bài: Ngắt câu ngắn, xuống dòng thoáng mắt, dùng dấu gạch đầu dòng tinh tế, dễ đọc lướt trên màn hình điện thoại.
3. Phần kết: Đưa ra 1 câu hỏi mở thông minh để kích thích độc giả để lại bình luận chia sẻ góc nhìn của họ.
4. Gợi ý 3-5 Hashtags phù hợp ngành nghề.`,
      variables: [
        {
          id: 'topic',
          label: 'Chủ đề bài viết',
          type: 'text',
          defaultValue: 'Sai lầm lớn nhất của tôi khi bắt đầu quản lý đội nhóm lần đầu tiên',
          placeholder: 'Ví dụ: Bài học quản lý dòng tiền, Cách từ chối việc quá tải'
        },
        {
          id: 'story_context',
          label: 'Câu chuyện hoặc bối cảnh thực tế',
          type: 'textarea',
          defaultValue: '3 năm trước khi mới được lên chức Lead, tôi cố làm hết mọi việc vì sợ nhân viên làm sai. Kết quả là tôi thức đến 2h sáng mỗi ngày còn team thì thụ động và không phát triển được.',
          placeholder: 'Mô tả ngắn sự việc đã xảy ra'
        },
        {
          id: 'core_lesson',
          label: 'Bài học đắt giá rút ra',
          type: 'textarea',
          defaultValue: 'Nhiệm vụ của người quản lý không phải là trở thành người giỏi nhất trong phòng, mà là tạo môi trường an toàn để nhân viên dám làm và chịu trách nhiệm.',
          placeholder: 'Thông điệp cốt lõi'
        },
        {
          id: 'target_audience',
          label: 'Độc giả mục tiêu',
          type: 'text',
          defaultValue: 'Các bạn trẻ đang làm Team Leader, Quản lý cấp trung và những người đang phấn đấu thăng tiến',
          placeholder: 'Đối tượng bạn muốn tiếp cận'
        },
        {
          id: 'tone_style',
          label: 'Phong cách & Giọng điệu',
          type: 'select',
          defaultValue: 'Khiêm tốn, chân thành, đúc kết thực chiến không giáo điều',
          options: [
            { label: 'Chân thành, truyền cảm hứng', value: 'Khiêm tốn, chân thành, đúc kết thực chiến không giáo điều' },
            { label: 'Thẳng thắn, phản biện tư duy cũ', value: 'Thẳng thắn, tư duy phản biện sắc bén, bóc tách thực tế' },
            { label: 'Chuyên gia phân tích dữ liệu', value: 'Khách quan, logic, dẫn chứng số liệu rõ ràng' }
          ]
        }
      ],
      sampleOutput: `Tôi từng nghĩ làm sếp nghĩa là phải biết hết mọi câu trả lời...`
    },
    beforeAfter: {
      context: 'Xây dựng thương hiệu cá nhân trên LinkedIn',
      before: 'Viết bài dài lê thê không xuống dòng, kể lể chung chung -> nhận được 2 lượt like từ người quen.',
      after: 'Bài viết có hook lôi cuốn, câu ngắn dễ đọc -> nhận hơn 250 likes, 40 bình luận chất lượng và 3 lời mời kết nối hợp tác.'
    },
    commonMistakes: [
      'Gắn quá nhiều hashtag (chỉ nên gắn 3-5 thẻ liên quan nhất).',
      'Chèn link ra ngoài ngay trong thân bài (thuật toán LinkedIn bóp tương tác link ngoài, nên để dưới comment).'
    ],
    copyCount: 1640,
    likesCount: 610,
    isFeatured: true
  },
  {
    id: 'uc-7',
    slug: 'doi-soat-sao-ke-ngan-hang-va-hoa-don',
    title: 'Đối Soát Sao Kê Ngân Hàng & Sổ Phụ Kế Toán Tự Động Bằng AI Prompt',
    categoryId: 'cat-1',
    categorySlug: 'ke-toan-tai-chinh',
    summary: 'Phát hiện nhanh các khoản chênh lệch, mã giao dịch không khớp và phân loại tự động thu - chi từ dữ liệu sao kê ngân hàng thô chỉ trong 60 giây.',
    targetTool: 'Claude',
    difficulty: 'Trung cấp',
    estimatedTime: '3 phút',
    tags: ['Sao kê ngân hàng', 'Kế toán', 'Đối soát', 'Dòng tiền', 'Hóa đơn'],
    benefits: [
      'Không còn cảnh căng mắt dò từng dòng giữa sổ kế toán và bảng sao kê ngân hàng',
      'Tự động lọc các giao dịch trùng lặp, sót hóa đơn hoặc sai lệch số tiền',
      'Phân loại dòng tiền vào các mục Thu bán hàng, Chi phí vận hành, Thuế chuẩn xác'
    ],
    workflow: [
      {
        stepNumber: 1,
        title: 'Xuất dữ liệu sao kê & Sổ kế toán',
        description: 'Tải file sao kê từ Internet Banking (dạng CSV hoặc copy text bảng giao dịch).',
        proTip: 'Chỉ cần copy 3 cột chính: Ngày GD, Số tiền (Thu/Chi), Nội dung chuyển khoản.'
      },
      {
        stepNumber: 2,
        title: 'Tùy biến quy tắc đối soát',
        description: 'Nhập thông tin ngân hàng và các quy tắc đặc thù của doanh nghiệp vào form bên dưới.',
        proTip: 'Chọn Claude 3.5 Sonnet nếu dữ liệu của bạn dài hơn 200 dòng giao dịch.'
      },
      {
        stepNumber: 3,
        title: 'Nhận bảng đối chiếu sai lệch',
        description: 'AI sẽ trả về danh sách các khoản khớp 100% và bảng riêng cho các khoản nghi vấn cần kế toán kiểm tra lại.',
        proTip: 'Lưu bảng đối soát vào báo cáo tài chính hàng tháng để phục vụ quyết toán thuế.'
      }
    ],
    promptTemplate: {
      templateText: `Bạn là Kế toán trưởng kiêm Chuyên gia Kiểm toán Tài chính nội bộ. Tôi cần bạn thực hiện đối soát dữ liệu sao kê ngân hàng với sổ quỹ kế toán:

- Ngân hàng phát sinh: {bank_name}
- Định dạng dữ liệu đầu vào: {data_format}
- Quy tắc phân loại thu/chi: {classification_rules}
- Xử lý các khoản chênh lệch / không rõ nguồn gốc: {discrepancy_action}

Dữ liệu sao kê thô cần đối soát:
--- BẮT ĐẦU DỮ LIỆU ---
{raw_transactions}
--- KẾT THÚC DỮ LIỆU ---

Nhiệm vụ của bạn:
1. Lập BẢNG TỔNG HỢP THU - CHI: Tổng số tiền Thu vào, Tổng số tiền Chi ra, Số dư đầu kỳ và Số dư cuối kỳ.
2. BẢNG PHÂN LOẠI CHI PHÍ: Gom nhóm các giao dịch vào các danh mục (Tiền thuê nhà, Điện nước, Lương thưởng, Tiếp khách, Thanh toán NCC...).
3. BẢNG CẢNH BÁO NGUY CƠ (Bắt buộc): Liệt kê các giao dịch không có mã hóa đơn, nội dung chuyển khoản mập mờ hoặc số tiền tròn bất thường cần kiểm tra lại chứng từ gốc.`,
      variables: [
        {
          id: 'bank_name',
          label: 'Ngân hàng phát sinh giao dịch',
          type: 'select',
          defaultValue: 'Vietcombank',
          options: [
            { label: 'Vietcombank', value: 'Vietcombank' },
            { label: 'Techcombank', value: 'Techcombank' },
            { label: 'MB Bank', value: 'MB Bank' },
            { label: 'ACB / VPBank / Khác', value: 'Ngân hàng thương mại Việt Nam' }
          ]
        },
        {
          id: 'data_format',
          label: 'Định dạng dữ liệu',
          type: 'text',
          defaultValue: 'Dữ liệu dạng bảng copy trực tiếp từ Internet Banking',
          placeholder: 'Ví dụ: CSV xuất từ ngân hàng'
        },
        {
          id: 'classification_rules',
          label: 'Quy tắc phân loại doanh thu/chi phí',
          type: 'text',
          defaultValue: 'Nội dung có chữ "TT HĐ" là thanh toán hóa đơn khách, "Lương" là chi phí nhân sự, còn lại gom vào CP quản lý',
          placeholder: 'Mô tả từ khóa để nhận diện'
        },
        {
          id: 'discrepancy_action',
          label: 'Cách xử lý khoản bất thường',
          type: 'select',
          defaultValue: 'Đánh dấu đỏ [CẦN KIỂM TRA] và nêu rõ lý do nghi vấn',
          options: [
            { label: 'Đánh dấu [CẦN KIỂM TRA] kèm lý do', value: 'Đánh dấu đỏ [CẦN KIỂM TRA] và nêu rõ lý do nghi vấn' },
            { label: 'Tách riêng thành bảng danh sách treo', value: 'Tách riêng thành bảng các khoản treo chờ đối soát bổ sung' }
          ]
        },
        {
          id: 'raw_transactions',
          label: 'Dán dữ liệu sao kê thô vào đây',
          type: 'textarea',
          defaultValue: `25/11/2026 | +25.000.000 | CTCP Hoa Mai TT HD 0012
26/11/2026 | -3.500.000 | Chi tien an trua tiep khach
26/11/2026 | -18.200.000 | Thanh toan tien thue van phong Thang 11
27/11/2026 | +12.000.000 | Nguyen Van B chuyen tien
27/11/2026 | -500.000 | Phi duy tri tai khoan va phi SMS`,
          placeholder: 'Dán các dòng sao kê vào đây...'
        }
      ],
      sampleOutput: `### BẢNG TỔNG HỢP DÒNG TIỀN:\n- Tổng tiền thu: 37.000.000 VNĐ\n- Tổng tiền chi: 22.200.000 VNĐ...`
    },
    beforeAfter: {
      context: 'Đối soát 200 giao dịch cuối tháng',
      before: 'In ra 10 trang giấy, dùng bút dạ quang gạch từng dòng mất 2 ngày làm việc, dễ đau mắt và bỏ sót.',
      after: 'Dán toàn bộ vào prompt Claude, 45 giây sau có ngay bảng phân loại kèm danh sách các khoản thiếu hóa đơn.'
    },
    commonMistakes: [
      'Copy thiếu cột Ngày tháng hoặc dấu âm/dương thể hiện Thu hoặc Chi.',
      'Dữ liệu sao kê bị mất định dạng phân cách hàng nghìn.'
    ],
    copyCount: 1150,
    likesCount: 470,
    isFeatured: true
  },
  {
    id: 'uc-8',
    slug: 'xay-dung-lo-trinh-onboarding-nhan-su-moi-30-ngay',
    title: 'Xây Dựng Kế Hoạch Hội Nhập (Onboarding Plan) 30 Ngày Cho Nhân Viên Mới',
    categoryId: 'cat-2',
    categorySlug: 'nhan-su-tuyen-dung',
    summary: 'Thiết kế hành trình hội nhập bài bản từ ngày đầu tiên đến hết tháng thử việc, giúp tân binh hòa nhập văn hóa, nắm bắt việc nhanh và giảm 70% tỷ lệ nghỉ việc sớm.',
    targetTool: 'ChatGPT',
    difficulty: 'Cơ bản',
    estimatedTime: '3 phút',
    tags: ['Onboarding', 'Nhân sự', 'Hội nhập', 'Đào tạo', 'Thử việc'],
    benefits: [
      'Nhân viên mới cảm thấy được chào đón và có định hướng rõ ràng từ ngày đầu',
      'Người hướng dẫn (Mentor) có sẵn checklist không sợ quên bàn giao tài khoản/công cụ',
      'Định lượng rõ ràng tiêu chuẩn đánh giá đạt hay không đạt sau 30 ngày thử việc'
    ],
    workflow: [
      {
        stepNumber: 1,
        title: 'Xác định vị trí và người hướng dẫn',
        description: 'Ghi rõ chức danh nhân viên mới, phòng ban và ai sẽ là Buddy/Mentor kèm cặp.',
        proTip: 'Cử một đồng nghiệp cùng cấp làm Buddy giúp nhân sự mới đỡ ngại khi hỏi việc.'
      },
      {
        stepNumber: 2,
        title: 'Tùy biến mục tiêu 30 ngày trong form',
        description: 'Điền các phần mềm nội bộ công ty và mục tiêu quan trọng cần tân binh hoàn thành.',
        proTip: 'Tuần đầu tiên nên tập trung 80% vào làm quen văn hóa và quy trình, 20% vào làm việc.'
      },
      {
        stepNumber: 3,
        title: 'Gửi kế hoạch trước ngày đi làm (Day 0)',
        description: 'Gửi email chào mừng kèm kế hoạch này cho nhân viên mới trước ngày đầu tiên nhận việc.',
        proTip: 'In sẵn bản checklist để trên bàn làm việc cùng quà chào đón (Welcome kit).'
      }
    ],
    promptTemplate: {
      templateText: `Bạn là Giám đốc Nhân sự & Trải nghiệm nhân viên (Head of HR & People Experience). Hãy thiết kế Kế hoạch Hội nhập (Onboarding Journey) 30 ngày chi tiết cho nhân sự mới:

- Vị trí nhân sự mới: {new_hire_role}
- Phòng ban / Nhóm: {team_department}
- Cấp bậc: {seniority_level}
- Người hướng dẫn trực tiếp (Mentor/Buddy): {mentor_name}
- Các công cụ / Phần mềm nội bộ cần cấp quyền: {software_tools}
- Mục tiêu then chốt cần nghiệm thu sau 30 ngày: {month1_deliverables}

Yêu cầu xuất ra định dạng chi tiết:
1. GIAI ĐOẠN 1: TUẦN 1 (HÒA NHẬP & QUY TRÌNH)
   - Ngày 1 (First Day): Các hoạt động làm quen, ăn trưa cùng team, cấp quyền công cụ.
   - Ngày 2 đến Ngày 5: Đọc tài liệu sản phẩm, tìm hiểu văn hóa công ty, cuộc họp 1-on-1 đầu tiên.
2. GIAI ĐOẠN 2: TUẦN 2 & 3 (BẮT TAY LÀM VIỆC CÓ HƯỚNG DẪN)
   - Nhận nhiệm vụ thử nghiệm đầu tiên (Small Win Project) để tạo sự tự tin.
   - Lịch kiểm tra tiến độ định kỳ (Check-in meeting).
3. GIAI ĐOẠN 3: TUẦN 4 (TỰ CHỦ & ĐÁNH GIÁ THÁNG ĐẦU)
   - Hoàn thành báo cáo đánh giá 30 ngày (30-day Review).
   - Bản khảo sát trải nghiệm của nhân sự mới đối với công ty.`,
      variables: [
        {
          id: 'new_hire_role',
          label: 'Vị trí nhân viên mới',
          type: 'text',
          defaultValue: 'Chuyên viên Phát triển Đối tác (B2B Partnership)',
          placeholder: 'Ví dụ: Kế toán viên, UI/UX Designer'
        },
        {
          id: 'team_department',
          label: 'Phòng ban làm việc',
          type: 'text',
          defaultValue: 'Phòng Kinh doanh & Mở rộng Thị trường',
          placeholder: 'Ví dụ: Phòng Marketing'
        },
        {
          id: 'seniority_level',
          label: 'Cấp bậc nhân sự',
          type: 'select',
          defaultValue: 'Chuyên viên (Middle)',
          options: [
            { label: 'Thực tập sinh / Junior mới ra trường', value: 'Junior / Intern' },
            { label: 'Chuyên viên có kinh nghiệm (Middle)', value: 'Middle' },
            { label: 'Quản lý / Trưởng nhóm (Leader / Manager)', value: 'Senior / Lead' }
          ]
        },
        {
          id: 'mentor_name',
          label: 'Người hướng dẫn kèm cặp',
          type: 'text',
          defaultValue: 'Chị Mai Lan (Senior BD Lead)',
          placeholder: 'Tên và chức danh người hướng dẫn'
        },
        {
          id: 'software_tools',
          label: 'Công cụ nội bộ cần cấp quyền',
          type: 'text',
          defaultValue: 'Slack, Email công ty, CRM HubSpot, Google Workspace, Notion',
          placeholder: 'Danh sách phần mềm'
        },
        {
          id: 'month1_deliverables',
          label: 'Mục tiêu nghiệm thu sau 30 ngày',
          type: 'textarea',
          defaultValue: 'Hiểu rõ mô hình sản phẩm, tự thực hiện thành thạo 5 cuộc gọi chào đối tác và xây dựng danh sách 50 khách hàng tiềm năng mới.',
          placeholder: 'Mục tiêu công việc tháng đầu'
        }
      ],
      sampleOutput: `### KẾ HOẠCH HỘI NHẬP 30 NGÀY - VỊ TRÍ CHUYÊN VIÊN BD\nTuần 1: Ngày 1 - Chào mừng & Cấp tài khoản...`
    },
    beforeAfter: {
      context: 'Quy trình đón nhân viên mới đi làm',
      before: 'Tân binh đến công ty ngồi chơi xơi nước cả ngày vì IT chưa cấp tài khoản, sếp bận không ai giao việc, cảm thấy hụt hẫng muốn nghỉ việc.',
      after: 'Lộ trình 30 ngày rõ ràng từng ngày, có Buddy ăn trưa cùng, nắm việc thần tốc và đạt KPI thử việc xuất sắc.'
    },
    commonMistakes: [
      'Giao bài toán quá khó ngay tuần đầu khiến nhân viên mới bị sốc áp lực.',
      'Không có các buổi họp 1-on-1 định kỳ để lắng nghe khó khăn của người mới.'
    ],
    copyCount: 820,
    likesCount: 340,
    isFeatured: false
  },
  {
    id: 'uc-9',
    slug: 'len-kich-ban-video-ngan-tiktok-reels-chuyen-doi-cao',
    title: 'Lên Kịch Bản Video Ngắn (TikTok / Reels / Shorts) 60 Giây Bán Hàng & Giáo Dục',
    categoryId: 'cat-3',
    categorySlug: 'marketing-truyen-thong',
    summary: 'Công thức kịch bản video ngắn chuẩn viral: 3 giây đầu giữ chân (Hook), 45 giây thân bài truyền tải giá trị thực chiến và 10 giây chốt đơn/kêu gọi hành động (CTA).',
    targetTool: 'ChatGPT',
    difficulty: 'Cơ bản',
    estimatedTime: '2 phút',
    tags: ['TikTok', 'Reels', 'Shorts', 'Video Script', 'Content Marketing'],
    benefits: [
      'Nắm trọn tâm lý 3 giây đầu tiên giúp giảm tỷ lệ người xem lướt qua',
      'Chia sẵn từng khung hình: Lời thoại (Voiceover), Hành động (Visual) và Hiệu ứng âm thanh (SFX)',
      'Sản xuất 10 kịch bản video chỉ trong vòng 30 phút'
    ],
    workflow: [
      {
        stepNumber: 1,
        title: 'Chọn thông điệp duy nhất cho video',
        description: 'Mỗi video ngắn 60 giây chỉ nên giải quyết 1 vấn đề đau đầu duy nhất của khách hàng.',
        proTip: 'Đừng cố nhồi nhét 5 tính năng sản phẩm vào 1 video 60 giây.'
      },
      {
        stepNumber: 2,
        title: 'Tùy biến phong cách trong form',
        description: 'Chọn định dạng: Hướng dẫn mẹo vặt, Kể chuyện tình huống, hay Đập tan định kiến sai lầm.',
        proTip: 'Hook mở đầu dạng "Nếu bạn đang... thì dừng lại ngay" luôn giữ chân người xem tốt nhất.'
      },
      {
        stepNumber: 3,
        title: 'Bấm máy quay và dựng video',
        description: 'Dựa vào cột Visual để quay các góc cận và chèn phụ đề lớn bắt mắt.',
        proTip: 'Luôn bật phụ đề tự động (Captions) vì 70% người dùng xem video khi tắt tiếng.'
      }
    ],
    promptTemplate: {
      templateText: `Bạn là Chuyên gia Sáng tạo Nội dung triệu view trên TikTok & Instagram Reels. Hãy viết kịch bản video ngắn chi tiết cho chủ đề sau:

- Sản phẩm / Dịch vụ / Chủ đề: {product_topic}
- Đối tượng người xem mục tiêu: {target_audience}
- Nỗi đau / Vấn đề video sẽ giải quyết: {customer_pain}
- Phong cách thể hiện: {video_style}
- Lời kêu gọi hành động (CTA) ở cuối video: {call_to_action}

Hãy viết kịch bản dưới dạng BẢNG 3 CỘT chi tiết từng giây (Thời lượng tổng cộng: 45 - 60 giây):
| Phân cảnh & Thời lượng | Hình ảnh & Góc quay (Visual / Action) | Lời thoại & Âm thanh (Audio / Voiceover / SFX) |
Quy chuẩn bắt buộc:
1. Giây 0 - 3 (HOOK): Câu mở đầu gây sốc hoặc chỉ mặt gọi tên đúng nỗi đau của người xem, kích thích dừng ngón tay lại.
2. Giây 4 - 45 (GIÁ TRỊ / GIẢI PHÁP): 3 bước giải quyết nhanh gọn, dễ hiểu, chứng minh giải pháp hiệu quả.
3. Giây 46 - 60 (CTA): Kêu gọi bình luận, lưu video hoặc bấm vào link sinh động, tự nhiên không gượng ép.`,
      variables: [
        {
          id: 'product_topic',
          label: 'Sản phẩm hoặc chủ đề video',
          type: 'text',
          defaultValue: 'Khóa học làm chủ Excel & AI tự động hóa báo cáo',
          placeholder: 'Ví dụ: Phần mềm quản lý bán hàng, Kem dưỡng da'
        },
        {
          id: 'target_audience',
          label: 'Đối tượng người xem',
          type: 'text',
          defaultValue: 'Dân văn phòng, kế toán và sinh viên mới đi làm hay phải làm báo cáo đêm',
          placeholder: 'Ai là người xem video này?'
        },
        {
          id: 'customer_pain',
          label: 'Nỗi đau hoặc vấn đề cần giải quyết',
          type: 'textarea',
          defaultValue: 'Ngồi tăng ca đến 9h tối chỉ để gõ thủ công từng hóa đơn vào Excel vì không biết dùng hàm tra cứu tự động.',
          placeholder: 'Mô tả vấn đề khiến khách hàng bức xúc'
        },
        {
          id: 'video_style',
          label: 'Phong cách thể hiện',
          type: 'select',
          defaultValue: 'Chỉ mặt điểm tên (Phản biện thực tế) + Hướng dẫn cầm tay chỉ việc',
          options: [
            { label: 'Phản biện thực tế + Mẹo thực chiến', value: 'Chỉ mặt điểm tên (Phản biện thực tế) + Hướng dẫn cầm tay chỉ việc' },
            { label: 'Kịch tính / Hài hước công sở', value: 'Tiểu phẩm hài hước ngắn nơi công sở, có tình huống éo le' },
            { label: 'Chuyên gia chia sẻ kiến thức điềm đạm', value: 'Phong thái chuyên gia tài chính điềm đạm, tin cậy' }
          ]
        },
        {
          id: 'call_to_action',
          label: 'Lời kêu gọi hành động cuối video',
          type: 'text',
          defaultValue: 'Bình luận chữ "EXCEL" bên dưới để mình gửi tặng trọn bộ 50 câu prompt tự động hóa',
          placeholder: 'Kêu gọi bình luận, lưu video...'
        }
      ],
      sampleOutput: `| Giây 0-3 | Cận cảnh gương mặt mệt mỏi trước màn hình Excel tối om | "Dừng ngay việc gõ tay từng dòng Excel lại nếu bạn không muốn tăng ca đến 9h tối!" |...`
    },
    beforeAfter: {
      context: 'Sản xuất video quảng bá sản phẩm',
      before: 'Quay video nói đều đều giới thiệu tính năng công ty suốt 2 phút, tỷ lệ giữ chân rơi rụng 90% sau 5 giây đầu.',
      after: 'Kịch bản có hook bùng nổ, bảng phân cảnh chi tiết giúp quay dựng chỉ mất 15 phút, video đạt 100.000 lượt xem tự nhiên.'
    },
    commonMistakes: [
      'Mở đầu bằng lời chào rườm rà "Xin chào các bạn mình là..." khiến người xem lướt qua ngay lập tức.',
      'Không ghi chú rõ góc quay khiến video bị đơn điệu một góc tĩnh.'
    ],
    copyCount: 1490,
    likesCount: 580,
    isFeatured: true
  },
  {
    id: 'uc-10',
    slug: 'kich-ban-xu-ly-tu-choi-gia-cao-khi-chot-sale',
    title: 'Kịch Bản Xử Lý Lời Từ Chối "Bên Em Giá Cao Quá" Của Khách Hàng B2B & B2C',
    categoryId: 'cat-4',
    categorySlug: 'kinh-doanh-ban-hang',
    summary: 'Chuyển hóa tình huống bị chê đắt thành cơ hội chốt deal: Chuyển hướng từ so sánh chi phí mua sang bài toán lợi ích hoàn vốn (ROI) và giá trị lâu dài.',
    targetTool: 'Claude',
    difficulty: 'Trung cấp',
    estimatedTime: '3 phút',
    tags: ['Sales', 'Xử lý từ chối', 'Bán hàng B2B', 'Đàm phán', 'Chốt sale'],
    benefits: [
      'Không bị cuốn vào bẫy giảm giá làm tụt biên lợi nhuận của công ty',
      'Có sẵn 3 kịch bản phản hồi theo từng tính cách khách hàng (Logic, Thực dụng, Cảm xúc)',
      'Giữ vững phong thái chuyên gia tư vấn thay vì người bán hàng nài nỉ'
    ],
    workflow: [
      {
        stepNumber: 1,
        title: 'Đồng cảm và làm rõ lý do',
        description: 'Đừng vội thanh minh. Hãy đồng cảm: "Em hiểu chi phí là yếu tố rất quan trọng với anh/chị".',
        proTip: 'Hỏi ngược lại 1 câu: "Anh/chị đang so sánh giá bên em với bên nào, hay so với ngân sách dự kiến ban đầu?".'
      },
      {
        stepNumber: 2,
        title: 'Tùy biến câu chuyện giá trị trong form',
        description: 'Điền các chi phí ẩn nếu khách mua phải hàng rẻ kém chất lượng.',
        proTip: 'Chi phí sửa chữa sai lầm luôn đắt gấp 5 lần chi phí mua giải pháp chuẩn ngay từ đầu.'
      },
      {
        stepNumber: 3,
        title: 'Gửi kịch bản hoặc gọi điện chốt',
        description: 'Áp dụng kịch bản đàm phán từng bước để hướng khách đến gói dùng thử hoặc chia nhỏ thanh toán.',
        proTip: 'Tặng thêm giá trị dịch vụ (bảo hành, đào tạo) thay vì giảm trực tiếp tiền mặt.'
      }
    ],
    promptTemplate: {
      templateText: `Bạn là Bậc thầy Đào tạo Bán hàng B2B hàng đầu thế giới (Top Sales Coach). Tôi đang gặp tình huống khách hàng phản hồi từ chối vì chê giá cao:

- Sản phẩm / Dịch vụ tôi đang chào bán: {product_offering}
- Mức giá chào bán: {quoted_price}
- Phản hồi từ chối chính xác của khách hàng: "{customer_objection}"
- Điểm vượt trội độc nhất (USP) của tôi so với các đối thủ giá rẻ: {unique_value}
- Thiệt hại / Chi phí ẩn nếu khách hàng chọn giải pháp giá rẻ kém chất lượng: {hidden_risks}

Hãy xây dựng giúp tôi 03 PHƯƠNG ÁN XỬ LÝ TỪ CHỐI THỰC CHIẾN:
1. PHƯƠNG ÁN 1: BÀI TOÁN HOÀN VỐN (ROI FRAMEWORK) - Chứng minh số tiền tiết kiệm được lớn hơn nhiều số tiền đầu tư ban đầu.
2. PHƯƠNG ÁN 2: BÓC TÁCH CHI PHÍ ẨN (TOTAL COST OF OWNERSHIP) - Chỉ ra vì sao mua rẻ ban đầu lại thành đắt đỏ về lâu dài.
3. PHƯƠNG ÁN 3: ĐỒNG HÀNH & CHIA NHỎ RỦI RO - Đề xuất phương án thanh toán theo giai đoạn hoặc cam kết bảo hành hoàn tiền.
Kèm kịch bản hội thoại mẫu (từng câu nói đối đáp cụ thể) để tôi có thể học thuộc hoặc gửi qua email/Zalo.`,
      variables: [
        {
          id: 'product_offering',
          label: 'Sản phẩm / Dịch vụ đang bán',
          type: 'text',
          defaultValue: 'Gói phần mềm ERP quản lý kho & bán hàng đa kênh cho doanh nghiệp vừa và nhỏ',
          placeholder: 'Ví dụ: Dịch vụ làm website, Khóa học ngoại ngữ'
        },
        {
          id: 'quoted_price',
          label: 'Mức giá chào bán',
          type: 'text',
          defaultValue: '35 triệu VNĐ/năm (đối thủ ngoài thị trường bán khoảng 15-20 triệu)',
          placeholder: 'Giá của bạn và giá đối thủ'
        },
        {
          id: 'customer_objection',
          label: 'Câu nói từ chối của khách',
          type: 'text',
          defaultValue: 'Bên em báo giá cao gấp đôi bên X, ngân sách bên anh đợt này không duyệt được mức này đâu.',
          placeholder: 'Câu khách hàng vừa nhắn hoặc nói'
        },
        {
          id: 'unique_value',
          label: 'Điểm vượt trội độc nhất (USP)',
          type: 'textarea',
          defaultValue: 'Hệ thống tự động đồng bộ tồn kho thời gian thực với Shopee/TikTok Shop, cam kết tỷ lệ sai lệch kho dưới 0.1%, có đội kỹ thuật hỗ trợ trực tiếp 24/7.',
          placeholder: 'Điểm mạnh nhất của bạn'
        },
        {
          id: 'hidden_risks',
          label: 'Rủi ro nếu khách mua gói giá rẻ',
          type: 'textarea',
          defaultValue: 'Các gói rẻ hay bị nghẽn mạng lúc chạy Flash Sale, sót đơn hàng, sai tồn kho dẫn đến bị sàn TMĐT phạt hàng chục triệu tiền vi phạm giao trễ.',
          placeholder: 'Thiệt hại khách có thể gánh chịu'
        }
      ],
      sampleOutput: `### PHƯƠNG ÁN 1: BÀI TOÁN ROI\n"Dạ em hoàn toàn hiểu anh đang cân nhắc về con số 35 triệu so với 20 triệu của bên X. Nhưng cho em hỏi thăm, trong đợt Sale vừa rồi, bên mình có từng bị phạt đơn hủy do lệch kho không ạ?..."`
    },
    beforeAfter: {
      context: 'Xử lý khi khách chê giá đắt',
      before: 'Cuống cuồng xin sếp giảm giá 20% -> Khách vẫn không mua vì nghĩ ban đầu mình hét giá khống.',
      after: 'Bình tĩnh chứng minh bài toán rủi ro lệch kho đắt hơn nhiều lần -> Khách gật đầu ký hợp đồng 35 triệu vì thấy yên tâm tuyệt đối.'
    },
    commonMistakes: [
      'Chê bai đối thủ cạnh tranh gay gắt làm khách hàng cảm thấy phản cảm.',
      'Hỏi dồn dập "Thế anh trả được bao nhiêu?" khiến vị thế thương hiệu bị giảm sút.'
    ],
    copyCount: 1320,
    likesCount: 510,
    isFeatured: true
  },
  {
    id: 'uc-11',
    slug: 'ra-soat-dieu-khoan-rui-ro-hop-dong-thuong-mai',
    title: 'Rà Soát Điểm Mù & Điều Khoản Rủi Ro Trong Hợp Đồng Kinh Tế / Dịch Vụ',
    categoryId: 'cat-5',
    categorySlug: 'hanh-chinh-van-phong',
    summary: 'Phát hiện ngay các bẫy điều khoản bất lợi về phạt vi phạm, kỳ hạn thanh toán trói buộc, thẩm quyền tòa án và điều khoản đơn phương hủy hợp đồng trước khi đặt bút ký.',
    targetTool: 'Claude',
    difficulty: 'Nâng cao',
    estimatedTime: '4 phút',
    tags: ['Hợp đồng', 'Pháp lý', 'Rà soát rủi ro', 'Hành chính', 'Luật thương mại'],
    benefits: [
      'Bảo vệ quyền lợi doanh nghiệp trước các điều khoản "cài cắm" khéo léo của đối tác',
      'Đề xuất sẵn câu từ thay thế (Drafting Alternative Clauses) chuẩn mực pháp lý',
      'Tiết kiệm chi phí thuê luật sư sơ bộ cho các hợp đồng thương mại thường nhật'
    ],
    workflow: [
      {
        stepNumber: 1,
        title: 'Xác định vị thế của bạn trong hợp đồng',
        description: 'Bạn là Bên A (Người trả tiền / Bên mua) hay Bên B (Người cung cấp dịch vụ / Bên bán)?',
        proTip: 'Vị thế khác nhau thì góc nhìn rủi ro sẽ hoàn toàn đảo ngược nhau.'
      },
      {
        stepNumber: 2,
        title: 'Tùy biến các điều khoản lo ngại vào form',
        description: 'Dán đoạn văn bản hợp đồng đối tác gửi sang vào khung dữ liệu.',
        proTip: 'Đặc biệt lưu ý Điều khoản Phạt vi phạm & Bồi thường thiệt hại (không được vượt quá 8% theo Luật Thương mại).'
      },
      {
        stepNumber: 3,
        title: 'Copy đề xuất sửa đổi gửi lại đối tác',
        description: 'Dùng văn bản điều chỉnh do AI soạn để đàm phán vòng 2 với đối tác.',
        proTip: 'Đánh dấu Track Changes trong file Word để đối tác dễ dàng theo dõi lý do sửa.'
      }
    ],
    promptTemplate: {
      templateText: `Bạn là Chuyên gia Cố vấn Pháp chế Doanh nghiệp & Luật sư Thương mại cấp cao. Hãy rà soát toàn diện dự thảo hợp đồng sau đây:

- Loại hợp đồng: {contract_type}
- Vị thế của công ty tôi: {my_party_role}
- Mối quan ngại lớn nhất của tôi: {primary_concern}
- Luật áp dụng điều chỉnh: {governing_law}

Nội dung hợp đồng cần rà soát:
--- BẮT ĐẦU VĂN BẢN HỢP ĐỒNG ---
{contract_text}
--- KẾT THÚC VĂN BẢN HỢP ĐỒNG ---

Nhiệm vụ kiểm định pháp lý của bạn:
1. BẢNG PHÂN TÍCH RỦI RO (Risk Matrix): Liệt kê các điều khoản có mức độ rủi ro CAO / TRUNG BÌNH đối với công ty tôi (chỉ rõ tên điều khoản và phân tích cặn kẽ vì sao nó bất lợi).
2. PHÁT HIỆN ĐIỀU KHOẢN TRÁI PHÁP LUẬT (nếu có): So sánh với Luật Thương mại và Bộ luật Dân sự hiện hành (ví dụ: mức trần phạt vi phạm 8%, bồi thường thiệt hại thực tế).
3. ĐỀ XUẤT PHƯƠNG ÁN SỬA ĐỔI CỤ THỂ (Rewording): Viết lại câu từ thay thế chuẩn xác từng câu chữ, vừa bảo vệ công ty tôi vừa giữ được tính thiện chí hợp tác.`,
      variables: [
        {
          id: 'contract_type',
          label: 'Loại hợp đồng',
          type: 'text',
          defaultValue: 'Hợp đồng cung cấp dịch vụ Marketing và Phát triển phần mềm',
          placeholder: 'Ví dụ: Hợp đồng mua bán hàng hóa, Hợp đồng thuê mặt bằng'
        },
        {
          id: 'my_party_role',
          label: 'Vị thế của công ty bạn',
          type: 'select',
          defaultValue: 'Bên B (Bên cung cấp dịch vụ / Bên nhận tiền)',
          options: [
            { label: 'Bên B (Bên cung cấp dịch vụ / Bán hàng)', value: 'Bên B (Bên cung cấp dịch vụ / Bên nhận tiền)' },
            { label: 'Bên A (Bên thuê dịch vụ / Mua hàng / Trả tiền)', value: 'Bên A (Bên thuê dịch vụ / Mua hàng / Trả tiền)' }
          ]
        },
        {
          id: 'primary_concern',
          label: 'Mối quan ngại lớn nhất của bạn',
          type: 'textarea',
          defaultValue: 'Sợ khách hàng trì hoãn nghiệm thu vô thời hạn để không trả đợt tiền cuối, và điều khoản phạt 1%/ngày quá hạn là quá nặng.',
          placeholder: 'Điều bạn lo lắng nhất'
        },
        {
          id: 'governing_law',
          label: 'Hệ thống luật áp dụng',
          type: 'text',
          defaultValue: 'Pháp luật Nước Cộng hòa Xã hội Chủ nghĩa Việt Nam',
          placeholder: 'Luật Việt Nam'
        },
        {
          id: 'contract_text',
          label: 'Đoạn văn bản hợp đồng cần kiểm tra',
          type: 'textarea',
          defaultValue: `Điều 6: Nghiệm thu và Thanh toán
6.1. Bên B bàn giao sản phẩm. Bên A có quyền kiểm tra và chỉ ký biên bản nghiệm thu khi Bên A thấy hoàn toàn hài lòng.
6.2. Nếu Bên B chậm tiến độ dù chỉ 1 ngày, Bên B chịu phạt vi phạm 20% tổng giá trị hợp đồng và bồi thường toàn bộ thiệt hại phát sinh.
6.3. Bên A có quyền đơn phương chấm dứt hợp đồng bất kỳ lúc nào mà không cần báo trước và không phải bồi thường bất kỳ chi phí nào cho Bên B.`,
          placeholder: 'Dán các điều khoản cần rà soát vào đây...'
        }
      ],
      sampleOutput: `### PHÂN TÍCH RỦI RO PHÁP LÝ:\n- Điều 6.1 (Rủi ro RẤT CAO): Cụm từ "thấy hoàn toàn hài lòng" mang tính chủ quan cảm tính...\n- Điều 6.2 (TRÁI LUẬT): Phạt 20% vi phạm Điều 301 Luật Thương mại (tối đa 8%)...`
    },
    beforeAfter: {
      context: 'Ký hợp đồng dịch vụ 200 triệu với đối tác lớn',
      before: 'Chủ quan đặt bút ký ngay không đọc kỹ, 3 tháng sau đối tác vịn vào điều khoản phạt 20% trừ sạch tiền lời.',
      after: 'Dùng prompt Claude bóc tách 3 điểm bẫy trái luật, sửa lại điều khoản nghiệm thu tự động sau 7 ngày, bảo toàn 100% dòng tiền.'
    },
    commonMistakes: [
      'Chỉ đọc số tiền và hạn thanh toán mà bỏ qua các điều khoản phạt vi phạm ở cuối hợp đồng.',
      'Dùng từ ngữ chỉnh sửa quá gay gắt khiến phòng pháp chế của đối tác từ chối đàm phán.'
    ],
    copyCount: 1750,
    likesCount: 710,
    isFeatured: true
  },
  {
    id: 'uc-12',
    slug: 'tu-dong-viet-email-xin-nghi-phep-va-ban-giao-cong-viec',
    title: 'Soạn Email Xin Nghỉ Phép & Bàn Giao Công Việc Chuyên Nghiệp Không Lo Sếp Khó',
    categoryId: 'cat-5',
    categorySlug: 'hanh-chinh-van-phong',
    summary: 'Mẫu thư xin nghỉ phép (nghỉ ốm, việc gia đình, phép năm) chuẩn phong thái văn phòng, có phương án phân công người trực thay rõ ràng giúp Sếp duyệt ngay trong một nốt nhạc.',
    targetTool: 'ChatGPT',
    difficulty: 'Cơ bản',
    estimatedTime: '2 phút',
    tags: ['Nghỉ phép', 'Email', 'Bàn giao việc', 'Hành chính', 'Công sở'],
    benefits: [
      'Thể hiện tinh thần trách nhiệm cao, không để công việc chung bị gián đoạn',
      'Đầy đủ thông tin: Lý do, thời gian nghỉ, người hỗ trợ thay thế và kênh liên lạc khẩn cấp',
      'Giúp Sếp an tâm tuyệt đối khi duyệt đơn nghỉ phép của bạn'
    ],
    workflow: [
      {
        stepNumber: 1,
        title: 'Thỏa thuận trước với đồng nghiệp hỗ trợ',
        description: 'Nhờ một đồng nghiệp thân cận hỗ trợ xử lý các đầu việc khẩn cấp trong những ngày bạn vắng mặt.',
        proTip: 'Hứa sẽ hỗ trợ lại đồng nghiệp khi họ có dịp nghỉ phép tương tự.'
      },
      {
        stepNumber: 2,
        title: 'Tùy biến lý do và thời gian trong form',
        description: 'Điền chính xác ngày bắt đầu, ngày đi làm lại và kênh liên lạc khẩn cấp.',
        proTip: 'Nếu là việc cá nhân tế nhị, chỉ cần ghi "giải quyết việc gia đình cá nhân", không cần kể chi tiết.'
      },
      {
        stepNumber: 3,
        title: 'Gửi email cho Sếp và CC các bên liên quan',
        description: 'Gửi trước tối thiểu 3-5 ngày đối với nghỉ phép năm, hoặc gửi sáng sớm nếu nghỉ ốm đột xuất.',
        proTip: 'Bật tính năng Tự động trả lời thư (Out of Office Auto-reply) trên Outlook/Gmail.'
      }
    ],
    promptTemplate: {
      templateText: `Bạn là Chuyên gia Giao tiếp Công sở & Văn hóa Doanh nghiệp. Hãy soạn giúp tôi bức email xin nghỉ phép gửi cấp trên và các đồng nghiệp liên quan:

- Người nhận chính (To): {manager_name} ({manager_title})
- Người được CC (Đồng nghiệp hỗ trợ): {backup_colleague}
- Thời gian xin nghỉ: {leave_duration} (từ ngày {start_date} đến hết ngày {end_date})
- Lý do xin nghỉ: {leave_reason}
- Phương án bàn giao công việc cụ thể: {handover_plan}
- Kênh liên lạc trong trường hợp có việc khẩn cấp: {emergency_contact}

Yêu cầu bức email:
1. Tiêu đề email (Subject Line) rõ ràng, chuẩn mực theo quy tắc: [Đơn xin nghỉ phép] - Họ và tên - Vị trí - Thời gian.
2. Lời mở đầu lịch sự, thông báo thời gian nghỉ rõ ràng.
3. Kế hoạch bàn giao đầu việc mạch lạc: Ai làm gì, tài liệu lưu ở đâu.
4. Lời cảm ơn chân thành và cam kết kiểm tra email khi cần thiết.`,
      variables: [
        {
          id: 'manager_name',
          label: 'Tên Sếp / Người quản lý trực tiếp',
          type: 'text',
          defaultValue: 'Anh Hoàng Nam - Trưởng phòng Vận hành',
          placeholder: 'Ví dụ: Chị Lan Anh'
        },
        {
          id: 'manager_title',
          label: 'Chức danh quản lý',
          type: 'text',
          defaultValue: 'Trưởng phòng',
          placeholder: 'Ví dụ: Giám đốc bộ phận'
        },
        {
          id: 'backup_colleague',
          label: 'Đồng nghiệp nhận bàn giao công việc',
          type: 'text',
          defaultValue: 'Bạn Minh Phương (Chuyên viên cùng team)',
          placeholder: 'Tên đồng nghiệp hỗ trợ'
        },
        {
          id: 'leave_duration',
          label: 'Số ngày xin nghỉ',
          type: 'text',
          defaultValue: '03 ngày làm việc',
          placeholder: 'Ví dụ: 2 ngày, 1 tuần'
        },
        {
          id: 'start_date',
          label: 'Ngày bắt đầu nghỉ',
          type: 'text',
          defaultValue: 'Thứ Năm (03/12/2026)',
          placeholder: 'Ngày bắt đầu'
        },
        {
          id: 'end_date',
          label: 'Ngày kết thúc nghỉ',
          type: 'text',
          defaultValue: 'Hết Thứ Sáu (04/12/2026), đi làm lại vào Thứ Hai (07/12/2026)',
          placeholder: 'Ngày đi làm lại'
        },
        {
          id: 'leave_reason',
          label: 'Lý do xin nghỉ',
          type: 'select',
          defaultValue: 'Nghỉ phép năm định kỳ để tái tạo năng lượng',
          options: [
            { label: 'Nghỉ phép năm định kỳ', value: 'Nghỉ phép năm định kỳ cùng gia đình' },
            { label: 'Nghỉ ốm / Khám sức khỏe', value: 'Nghỉ ốm theo chỉ định của bác sĩ' },
            { label: 'Giải quyết việc riêng gia đình', value: 'Giải quyết một số công việc quan trọng của gia đình' }
          ]
        },
        {
          id: 'handover_plan',
          label: 'Kế hoạch bàn giao công việc',
          type: 'textarea',
          defaultValue: 'Báo cáo tuần đã hoàn thành và gửi Sếp hôm qua. Các email hỗ trợ khách hàng khẩn cấp bạn Minh Phương sẽ trực thay. Các file tài liệu đều đã lưu trên Google Drive chung của phòng.',
          placeholder: 'Tóm tắt công việc đã thu xếp'
        },
        {
          id: 'emergency_contact',
          label: 'Kênh liên lạc khẩn cấp',
          type: 'text',
          defaultValue: 'Số điện thoại cá nhân / Zalo: 0987.xxx.xxx (Em luôn mở chuông đối với các việc phát sinh khẩn cấp)',
          placeholder: 'Số điện thoại hoặc Zalo'
        }
      ],
      sampleOutput: `Tiêu đề: [Đơn xin nghỉ phép] - Nguyễn Văn A - Chuyên viên Vận hành (03/12 - 04/12/2026)...`
    },
    beforeAfter: {
      context: 'Xin nghỉ phép 3 ngày',
      before: 'Nhắn 1 câu cộc lốc trên Zalo "Sếp ơi mai em nghỉ nhé" -> Sếp khó chịu, đánh giá thiếu chuyên nghiệp và không an tâm.',
      after: 'Email bài bản có người trực thay và số điện thoại khẩn cấp -> Sếp bấm "Approved, chúc em nghỉ ngơi vui vẻ" ngay sau 5 phút.'
    },
    commonMistakes: [
      'Không báo trước đủ sớm làm cả phòng bị động xoay xở.',
      'Nghỉ phép mà tắt máy hoàn toàn không để lại số liên lạc trong tình huống khẩn cấp.'
    ],
    copyCount: 1910,
    likesCount: 780,
    isFeatured: true
  }
];
