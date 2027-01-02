import UIKit
import SwiftUI
import UniformTypeIdentifiers

/// A request belongs to a particular destination even if another panel opens later.
struct ImportRequest: Identifiable {
    let id = UUID()
    let compare: Bool
    let body: Bool
    let folder: Bool
}

/// Acquire access in the picker/openURL callback, before crossing the task boundary.
/// A file imported as a copy belongs to the app, so a false return is normal.
final class DocumentIntake: @unchecked Sendable {
    let request: ImportRequest
    let urls: [URL]
    private let leases: [URL]

    init(_ urls: [URL], request: ImportRequest) {
        self.request = request
        self.urls = urls
        leases = urls.filter { $0.startAccessingSecurityScopedResource() }
    }
    deinit { for url in leases { url.stopAccessingSecurityScopedResource() } }

    func load() -> ImportBatch {
        withExtendedLifetime(self) {
            if request.folder, let folder = urls.first {
                return ImportBatch.readFolder(folder)
            }
            return ImportBatch.read(urls)
        }
    }
}

/// Using a copy makes opaque extensions and temporary cloud-provider URLs local
/// before the editor reads them. Folder access is a separate, explicit action.
@MainActor
struct AssetDocumentPicker: UIViewControllerRepresentable {
    let request: ImportRequest
    let complete: (DocumentIntake?) -> Void

    func makeCoordinator() -> Coordinator { Coordinator(self) }
    func makeUIViewController(context: Context) -> UIDocumentPickerViewController {
        let picker = UIDocumentPickerViewController(
            forOpeningContentTypes: request.folder ? [.folder] : [.item, .data],
            asCopy: !request.folder
        )
        picker.allowsMultipleSelection = !request.folder
        picker.shouldShowFileExtensions = true
        picker.delegate = context.coordinator
        return picker
    }
    func updateUIViewController(_ controller: UIDocumentPickerViewController, context: Context) {}

    @MainActor final class Coordinator: NSObject, UIDocumentPickerDelegate {
        private var owner: AssetDocumentPicker?
        init(_ owner: AssetDocumentPicker) { self.owner = owner }
        func documentPicker(_ controller: UIDocumentPickerViewController, didPickDocumentsAt urls: [URL]) {
            guard let current = owner else { return }
            owner = nil
            current.complete(DocumentIntake(urls, request: current.request))
        }
        func documentPickerWasCancelled(_ controller: UIDocumentPickerViewController) {
            let current = owner
            owner = nil
            current?.complete(nil)
        }
    }
}
