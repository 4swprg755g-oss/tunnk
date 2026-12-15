import SwiftUI

// MARK: - Loading state

@MainActor
final class AppBootstrapper: ObservableObject {
    enum Stage: String {
        case preparing = "Đang chuẩn bị ứng dụng..."
        case loadingConfig = "Đang nạp cấu hình..."
        case loadingPresets = "Đang nạp preset..."
        case loadingShaders = "Đang nạp shader..."
        case initializingEngine = "Đang khởi tạo UnityFSEngine..."
        case ready = "Hoàn tất"
        case failed = "Không thể tải dữ liệu"
    }

    @Published private(set) var stage: Stage = .preparing
    @Published private(set) var progress: Double = 0
    @Published private(set) var errorMessage: String?
    @Published private(set) var isReady = false

    /// Gọi một lần khi ứng dụng khởi động.
    /// Thay các closure mẫu bằng hàm nạp thật của dự án.
    func load(
        loadConfig: () async throws -> Void,
        loadPresets: () async throws -> Void,
        loadShaders: () async throws -> Void,
        initializeEngine: () async throws -> Void
    ) async {
        guard !isReady else { return }

        do {
            stage = .preparing
            progress = 0.05

            stage = .loadingConfig
            try await loadConfig()
            progress = 0.25

            stage = .loadingPresets
            try await loadPresets()
            progress = 0.50

            stage = .loadingShaders
            try await loadShaders()
            progress = 0.75

            stage = .initializingEngine
            try await initializeEngine()
            progress = 1.0

            stage = .ready
            isReady = true
        } catch {
            stage = .failed
            errorMessage = error.localizedDescription
            isReady = false
        }
    }

    func retry(
        loadConfig: @escaping () async throws -> Void,
        loadPresets: @escaping () async throws -> Void,
        loadShaders: @escaping () async throws -> Void,
        initializeEngine: @escaping () async throws -> Void
    ) async {
        errorMessage = nil
        progress = 0
        await load(
            loadConfig: loadConfig,
            loadPresets: loadPresets,
            loadShaders: loadShaders,
            initializeEngine: initializeEngine
        )
    }
}

// MARK: - Loading screen

struct AppLoadingView: View {
    @ObservedObject var bootstrapper: AppBootstrapper

    var body: some View {
        ZStack {
            LinearGradient(
                colors: [
                    Color(red: 0.035, green: 0.045, blue: 0.075),
                    Color(red: 0.075, green: 0.085, blue: 0.13)
                ],
                startPoint: .topLeading,
                endPoint: .bottomTrailing
            )
            .ignoresSafeArea()

            VStack(spacing: 22) {
                ZStack {
                    Circle()
                        .stroke(.white.opacity(0.10), lineWidth: 5)
                        .frame(width: 82, height: 82)

                    Circle()
                        .trim(from: 0, to: max(0.03, bootstrapper.progress))
                        .stroke(
                            AngularGradient(
                                colors: [.cyan, .blue, .purple, .cyan],
                                center: .center
                            ),
                            style: StrokeStyle(lineWidth: 5, lineCap: .round)
                        )
                        .rotationEffect(.degrees(-90))
                        .frame(width: 82, height: 82)
                        .animation(.easeInOut(duration: 0.35), value: bootstrapper.progress)

                    Image(systemName: "shippingbox.fill")
                        .font(.system(size: 27, weight: .semibold))
                        .foregroundStyle(.white)
                }

                VStack(spacing: 7) {
                    Text("TunUnityFS")
                        .font(.system(size: 25, weight: .bold, design: .rounded))
                        .foregroundStyle(.white)

                    Text("LOADING CODE")
                        .font(.system(size: 11, weight: .bold, design: .monospaced))
                        .tracking(2.2)
                        .foregroundStyle(.cyan)
                }

                VStack(spacing: 10) {
                    HStack {
                        Text(bootstrapper.stage.rawValue)
                            .font(.system(size: 13, weight: .medium))
                            .foregroundStyle(.white.opacity(0.82))
                        Spacer()
                        Text("\(Int(bootstrapper.progress * 100))%")
                            .font(.system(size: 13, weight: .bold, design: .monospaced))
                            .foregroundStyle(.white)
                    }

                    GeometryReader { geometry in
                        ZStack(alignment: .leading) {
                            Capsule().fill(.white.opacity(0.12))
                            Capsule()
                                .fill(
                                    LinearGradient(
                                        colors: [.cyan, .blue, .purple],
                                        startPoint: .leading,
                                        endPoint: .trailing
                                    )
                                )
                                .frame(width: geometry.size.width * bootstrapper.progress)
                                .animation(.easeInOut(duration: 0.35), value: bootstrapper.progress)
                        }
                    }
                    .frame(height: 7)
                }
                .frame(maxWidth: 300)

                if let message = bootstrapper.errorMessage {
                    VStack(spacing: 10) {
                        Text(message)
                            .font(.system(size: 12))
                            .foregroundStyle(.red.opacity(0.95))
                            .multilineTextAlignment(.center)

                        Text("Kiểm tra dữ liệu hoặc thử tải lại.")
                            .font(.system(size: 11))
                            .foregroundStyle(.white.opacity(0.6))
                    }
                    .frame(maxWidth: 300)

                    Button {
                        NotificationCenter.default.post(
                            name: .tunUnityFSRetryLoading,
                            object: nil
                        )
                    } label: {
                        Label("Thử tải lại", systemImage: "arrow.clockwise")
                            .font(.system(size: 14, weight: .semibold))
                            .foregroundStyle(.black)
                            .padding(.horizontal, 22)
                            .padding(.vertical, 11)
                            .background(.cyan, in: Capsule())
                    }
                } else {
                    Text("Đang kiểm tra và nạp các thành phần cần thiết")
                        .font(.system(size: 11))
                        .foregroundStyle(.white.opacity(0.45))
                }
            }
            .padding(28)
        }
        .accessibilityElement(children: .combine)
        .accessibilityLabel("Đang tải TunUnityFS")
    }
}

extension Notification.Name {
    static let tunUnityFSRetryLoading = Notification.Name("tunUnityFSRetryLoading")
}

// MARK: - Root integration example
//
// Trong App hiện tại, tạo một AppBootstrapper dùng chung:
//
// @StateObject private var bootstrapper = AppBootstrapper()
//
// Sau đó hiển thị nội dung chính khi bootstrapper.isReady == true,
// còn lại hiển thị AppLoadingView(bootstrapper: bootstrapper).
//
// Ví dụ:
//
// struct AppRootView: View {
//     @StateObject private var bootstrapper = AppBootstrapper()
//
//     var body: some View {
//         Group {
//             if bootstrapper.isReady {
//                 MainContentView()
//             } else {
//                 AppLoadingView(bootstrapper: bootstrapper)
//             }
//         }
//         .task {
//             await bootstrapper.load(
//                 loadConfig: { try await AppServices.loadConfig() },
//                 loadPresets: { try await AppServices.loadPresets() },
//                 loadShaders: { try await AppServices.loadShaders() },
//                 initializeEngine: { try await AppServices.initializeUnityFSEngine() }
//             )
//         }
//     }
// }
//
// IMPORTANT:
// - AppServices ở ví dụ trên là tên minh họa. Thay bằng API thật của dự án.
// - Không tăng progress giả theo timer. Chỉ cập nhật sau khi tác vụ hoàn tất.
// - Không dùng DispatchQueue.main.sync hoặc Thread.sleep trong lúc khởi động.
// - Nếu dự án dùng UIKit thay vì SwiftUI, cần tích hợp view này qua UIHostingController.
